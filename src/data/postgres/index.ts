import { PrismaClient } from '../../generated/prisma/client.js';
import { PrismaPg } from '@prisma/adapter-pg';
import env from 'env-var';

const adapter = new PrismaPg({
  connectionString: env.get('POSTGRES_URL').required().asString(),
});

export const prisma = new PrismaClient({ adapter });
