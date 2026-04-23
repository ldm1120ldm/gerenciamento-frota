import bcrypt from 'bcryptjs';
import { PrismaClient, UserRole } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const equipmentTypes = ['Caminhao', 'Escavadeira', 'Trator de Esteira', 'Moto Niveladora', 'Caminhao Pipa', 'Perfuratriz'];

  for (const name of equipmentTypes) {
    await prisma.equipmentType.upsert({
      where: { name },
      update: {},
      create: { name },
    });
  }

  const adminPassword = await bcrypt.hash('123456', 10);

  await prisma.user.upsert({
    where: { login: 'admin' },
    update: {},
    create: {
      name: 'Administrador',
      login: 'admin',
      passwordHash: adminPassword,
      role: UserRole.ADMIN,
    },
  });

  const truckType = await prisma.equipmentType.findUnique({ where: { name: 'Caminhao' } });
  if (truckType) {
    await prisma.equipment.upsert({
      where: { tag: 'F24' },
      update: {},
      create: {
        tag: 'F24',
        name: 'Caminhao F24',
        typeId: truckType.id,
      },
    });
  }

  await prisma.stopReason.createMany({
    data: [
      { name: 'Manutencao', category: 'MANUTENCAO', productive: false },
      { name: 'Banheiro', category: 'PESSOAL', productive: false },
      { name: 'Outros', category: 'OUTROS', productive: false },
    ],
    skipDuplicates: true,
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
