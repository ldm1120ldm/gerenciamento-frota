import express from 'express';
import cors from 'cors';
import authRoutes from './routes/auth.routes.js';
import equipmentRoutes from './routes/equipment.routes.js';
import eventRoutes from './routes/event.routes.js';
import syncRoutes from './routes/sync.routes.js';
import kpiRoutes from './routes/kpi.routes.js';
import { authMiddleware } from './middleware/auth.js';

export const app = express();

app.use(cors());
app.use(express.json());

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.use('/api/auth', authRoutes);
app.use('/api/equipments', authMiddleware, equipmentRoutes);
app.use('/api/events', authMiddleware, eventRoutes);
app.use('/api/sync', authMiddleware, syncRoutes);
app.use('/api/kpis', authMiddleware, kpiRoutes);
