// Global test setup for e2e tests
import { PrismaClient } from '@prisma/client';

// Increase timeout for e2e tests
jest.setTimeout(30000);

// Global teardown to clean up database connections
afterAll(async () => {
  const prisma = new PrismaClient();
  await prisma.$disconnect();
});
