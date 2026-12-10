import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from './generated/prisma/index.js';

if (!process.env.DATABASE_URL) {
  throw new Error('Falta DATABASE_URL: copia .env.example a .env y revisa la conexión');
}

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });

export const prisma = new PrismaClient({ adapter });