import 'dotenv/config';
import crypto from 'node:crypto';
import { ensureSchema, getPool, hashPasswordWithSalt } from './db.js';

async function seedAdmin() {
  const username = process.env.ADMIN_USERNAME?.trim();
  const password = process.env.ADMIN_PASSWORD;

  if (!username || !password) {
    console.error('Please set ADMIN_USERNAME and ADMIN_PASSWORD in your .env file.');
    process.exit(1);
  }

  await ensureSchema();
  const db = getPool();
  const salt = crypto.randomBytes(16).toString('hex');
  const passwordHash = hashPasswordWithSalt(password, salt);

  await db.query(
    `INSERT INTO admin_users (username, password_hash, salt, role)
     VALUES ($1, $2, $3, 'admin')
     ON CONFLICT (username)
     DO UPDATE SET password_hash = EXCLUDED.password_hash, salt = EXCLUDED.salt, role = 'admin'`,
    [username, passwordHash, salt]
  );

  console.log(`Admin user "${username}" saved to NeonDB with salted PBKDF2-SHA256 hash.`);
  await db.end();
}

seedAdmin().catch((err) => {
  console.error('Failed to seed admin user:', err.message);
  process.exit(1);
});
