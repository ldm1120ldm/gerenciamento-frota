import { Router } from 'express';
import { z } from 'zod';
import { prisma } from '../config/prisma.js';

const router = Router();

router.get('/', async (_req, res) => {
  const items = await prisma.equipment.findMany({ include: { type: true }, orderBy: { tag: 'asc' } });
  res.json(items);
});

router.post('/', async (req, res) => {
  const schema = z.object({
    tag: z.string().min(1),
    name: z.string().min(1),
    typeId: z.number().int(),
  });

  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ message: 'Dados invalidos.', errors: parsed.error.flatten() });
  }

  const created = await prisma.equipment.create({ data: parsed.data });
  return res.status(201).json(created);
});

export default router;
