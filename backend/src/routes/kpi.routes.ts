import { Router } from 'express';
import { getDashboardSummary } from '../services/kpi.service.js';

const router = Router();

router.get('/summary', async (_req, res) => {
  const data = await getDashboardSummary();
  res.json(data);
});

export default router;
