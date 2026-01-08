/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-call */
import {
  PrismaClient,
  ClientType,
  ProjectStatus,
  InvoiceStatus,
  EventType,
} from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import * as bcrypt from 'bcrypt';

if (!process.env.DATABASE_URL) {
  throw new Error('❌ DATABASE_URL is missing');
}

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});

const prisma = new PrismaClient({ adapter });

async function main() {
  console.log('🌱 Start seeding...');

  const password = await bcrypt.hash('password123', 10);

  const user = await prisma.user.upsert({
    where: { email: 'anthony@colearn.app' },
    update: {},
    create: {
      email: 'anthony@colearn.app',
      password,
      settings: {
        create: {
          monthlyRevenueGoal: 8000.0,
          taxRate: 22.0,
        },
      },
    },
  });

  console.log(`👤 User created: ${user.email}`);

  // 3. Create Clients
  const clientSchool = await prisma.client.create({
    data: {
      name: 'Simplon',
      type: ClientType.SCHOOL,
      contacts: {
        create: { name: 'Directeur Pédago', email: 'dir@simplon.co' },
      },
    },
  });

  const clientCompany = await prisma.client.create({
    data: {
      name: 'TechCorp SaaS',
      type: ClientType.COMPANY,
      vatNumber: 'FR123456789',
    },
  });

  // 4. Create Project & Tasks
  await prisma.project.create({
    data: {
      name: 'Refonte Dashboard V2',
      clientId: clientCompany.id,
      status: ProjectStatus.IN_PROGRESS,
      tasks: {
        create: [
          { title: 'Configurer Docker', status: 'DONE', priority: 'HIGH' },
          { title: 'Intégrer Stripe', status: 'TODO', priority: 'URGENT' },
          { title: 'Fix bug login', status: 'DOING', priority: 'MEDIUM' },
        ],
      },
    },
  });

  // 5. Create Invoices (Finance Widget)
  // Facture payée
  await prisma.invoice.create({
    data: {
      number: '2024-001',
      clientId: clientCompany.id,
      status: InvoiceStatus.PAID,
      amount: 2500,
      vat: 500,
      total: 3000,
      dueDate: new Date(),
      paidAt: new Date(),
    },
  });

  // Facture en retard
  await prisma.invoice.create({
    data: {
      number: '2023-128',
      clientId: clientSchool.id,
      status: InvoiceStatus.OVERDUE,
      amount: 1000,
      vat: 0,
      total: 1000,
      dueDate: new Date('2023-12-25'),
    },
  });

  // 6. Create Agenda Events
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  tomorrow.setHours(9, 0, 0, 0);
  const tomorrowEnd = new Date(tomorrow);
  tomorrowEnd.setHours(12, 0, 0, 0);

  await prisma.event.create({
    data: {
      title: 'Cours React Avancé',
      start: tomorrow,
      end: tomorrowEnd,
      type: EventType.COURSE,
      clientId: clientSchool.id,
      courseMeta: {
        create: {
          room: 'Salle Alan Turing',
          isSigned: false,
        },
      },
    },
  });

  console.log('✅ Seeding finished.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
