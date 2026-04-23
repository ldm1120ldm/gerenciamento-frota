import { prisma } from '../config/prisma.js';

export async function getDashboardSummary() {
  const totalEquipments = await prisma.equipment.count({ where: { active: true } });
  const totalUsers = await prisma.user.count({ where: { active: true } });
  const totalEventsToday = await prisma.operationEvent.count({
    where: {
      eventTime: {
        gte: new Date(new Date().setHours(0, 0, 0, 0)),
      },
    },
  });

  const productiveEvents = await prisma.operationEvent.count({
    where: {
      eventType: {
        in: ['LOADING_START', 'LOADING_END', 'HAUL_TO_DUMP', 'DUMP_START', 'DUMP_END', 'RETURN_TO_LOAD'],
      },
    },
  });

  const stopEvents = await prisma.operationEvent.count({
    where: {
      eventType: {
        in: ['MAINTENANCE_STOP', 'RESTROOM_STOP', 'OTHER_STOP'],
      },
    },
  });

  return {
    totalEquipments,
    totalUsers,
    totalEventsToday,
    productiveEvents,
    stopEvents,
  };
}
