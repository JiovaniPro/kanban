import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3';
import { PrismaClient } from '../src/generated/prisma/client';

const prisma = new PrismaClient({
  adapter: new PrismaBetterSqlite3({ url: process.env.DATABASE_URL! }),
});

// ajoute les utilisateurs de démo, sans doublon si on relance le seed
async function main() {
  for (const name of ['Alice Martin', 'Karim Benali', 'Sofia Rossi']) {
    await prisma.user.upsert({ where: { name }, update: {}, create: { name } });
  }
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
