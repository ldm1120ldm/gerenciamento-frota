import { Router } from 'express';
import { z } from 'zod';
import { prisma } from '../config/prisma.js';

const router = Router();

const eventSchema = z.object({
  uuid: z.string().min(1),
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

router.get('/', async (_req, res) => {
  const events = await prisma.operationEvent.findMany({
    include: {
      user: true,
      equipment: true,
    },
    orderBy: { eventTime: 'desc' },
    take: 100,
  });

  res.json(events);
});

router.post('/', async (req, res) => {
  const parsed = eventSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ message: 'Dados invalidos.', errors: parsed.error.flatten() });
  }

  const event = await prisma.operationEvent.create({
    data: {
      ...parsed.data,
      eventTime: new Date(parsed.data.eventTime),
      syncedAt: new Date(),
    },
  });

  res.status(201).json(event);
});

export default router;
