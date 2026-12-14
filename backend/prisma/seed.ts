import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3';
import { PrismaClient } from '../src/generated/prisma/client';

const prisma = new PrismaClient({
  adapter: new PrismaBetterSqlite3({ url: process.env.DATABASE_URL! }),
});

async function main() {
  // upsert pour pouvoir relancer le seed sans créer de doublons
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
