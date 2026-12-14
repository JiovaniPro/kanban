import { execSync } from 'node:child_process';
import { rmSync } from 'node:fs';

// Base jetable, recréée à chaque exécution : dev.db n'est jamais touchée.
export default function globalSetup() {
  process.env.DATABASE_URL = 'file:./test.db';
  rmSync('test.db', { force: true });
  execSync('pnpm exec prisma migrate deploy', { stdio: 'inherit' });
}
