import { Router } from 'express';
import { z } from 'zod';
import { prisma } from '../config/prisma.js';

const router = Router();

const syncItem = z.object({
  uuid: z.string(),
  equipmentId: z.number().int(),
  userId: z.number().int(),
  eventType: z.enum([
    'LOGIN',
    'LOADING_START',
    'LOADING_END',
    'HAUL_TO_DUMP',
    'DUMP_START',
    'DUMP_END',
    'RETURN_TO_LOAD',
    'MAINTENANCE_STOP',
    'RESTROOM_STOP',
    'OTHER_STOP',
  ]),
  eventTime: z.string().datetime(),
  notes: z.string().optional(),
  latitude: z.number().optional(),
  longitude: z.number().optional(),
  deviceId: z.string().optional(),
});

router.post('/events', async (req, res) => {
  const schema = z.object({ items: z.array(syncItem) });
  const parsed = schema.safeParse(req.body);

  if (!parsed.success) {
    return res.status(400).json({ message: 'Payload invalido.', errors: parsed.error.flatten() });
  }

  const synced: string[] = [];
  const skipped: string[] = [];

  for (const item of parsed.data.items) {
    const exists = await prisma.operationEvent.findUnique({ where: { uuid: item.uuid } });
    if (exists) {
      skipped.push(item.uuid);
      continue;
    }

    await prisma.operationEvent.create({
      data: {
        ...item,
        eventTime: new Date(item.eventTime),
        syncStatus: 'SYNCED',
        syncedAt: new Date(),
      },
    });

    synced.push(item.uuid);
  }

  return res.json({ synced, skipped, received: parsed.data.items.length });
});

export default router;
