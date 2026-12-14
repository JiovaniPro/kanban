import { execSync } from 'node:child_process';
import { rmSync } from 'node:fs';

// base jetable recréée à chaque lancement, on ne touche pas à dev.db
export default function globalSetup() {
  process.env.DATABASE_URL = 'file:./test.db';
  rmSync('test.db', { force: true });
  execSync('pnpm exec prisma migrate deploy', { stdio: 'inherit' });
}
