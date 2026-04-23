import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { z } from 'zod';
import { prisma } from '../config/prisma.js';
import { env } from '../config/env.js';

const router = Router();

router.post('/login', async (req, res) => {
  const schema = z.object({
    login: z.string().min(1),
    password: z.string().min(1),
  });

  const result = schema.safeParse(req.body);
  if (!result.success) {
    return res.status(400).json({ message: 'Dados invalidos.', errors: result.error.flatten() });
  }

  const user = await prisma.user.findUnique({ where: { login: result.data.login } });
  if (!user) {
    return res.status(401).json({ message: 'Usuario ou senha invalidos.' });
  }

  const passwordValid = await bcrypt.compare(result.data.password, user.passwordHash);
  if (!passwordValid) {
    return res.status(401).json({ message: 'Usuario ou senha invalidos.' });
  }

  const token = jwt.sign({ id: user.id, login: user.login, role: user.role }, env.jwtSecret, {
    expiresIn: '12h',
  });

  return res.json({
    token,
    user: {
      id: user.id,
      name: user.name,
      login: user.login,
      role: user.role,
    },
  });
});

export default router;
