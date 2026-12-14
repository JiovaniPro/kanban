import { execSync } from 'node:child_process';
import { rmSync } from 'node:fs';

// recrée une base de test vide avant les tests e2e
export default function globalSetup() {
  process.env.DATABASE_URL = 'file:./test.db';
  rmSync('test.db', { force: true });
  execSync('pnpm exec prisma migrate deploy', { stdio: 'inherit' });
}
