import crypto from 'node:crypto';
import { Pool } from 'pg';

let pool = null;
let schemaPromise = null;

function createPool() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error('DATABASE_URL environment variable is not set.');
  }

  const isLocal =
    connectionString.includes('localhost') || connectionString.includes('127.0.0.1');

  return new Pool({
    connectionString,
    max: 5,
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 10000,
    ssl: isLocal ? false : { rejectUnauthorized: false },
  });
}

export function getPool() {
  if (!pool) {
    pool = createPool();
  }
  return pool;
}

export function hashPasswordWithSalt(password, salt) {
  return crypto.pbkdf2Sync(password, salt, 150000, 32, 'sha256').toString('hex');
}

export async function ensureSchema() {
  if (schemaPromise) return schemaPromise;

  schemaPromise = (async () => {
    const db = getPool();

    await db.query(`
      CREATE TABLE IF NOT EXISTS site_content (
        id TEXT PRIMARY KEY,
        data JSONB NOT NULL,
        updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      );
    `);

    await db.query(`
      CREATE TABLE IF NOT EXISTS citizen_messages (
        id SERIAL PRIMARY KEY,
        name TEXT NOT NULL,
        phone TEXT NOT NULL,
        ward TEXT NOT NULL DEFAULT '',
        topic TEXT NOT NULL,
        message TEXT NOT NULL,
        status TEXT NOT NULL DEFAULT 'new',
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      );
    `);

    await db.query(`
      CREATE TABLE IF NOT EXISTS admin_users (
        id SERIAL PRIMARY KEY,
        username TEXT UNIQUE NOT NULL,
        password_hash TEXT NOT NULL,
        salt TEXT NOT NULL,
        role TEXT NOT NULL DEFAULT 'admin',
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      );
    `);

    // Auto-seed initial admin from environment variables if table is empty
    const adminUser = process.env.ADMIN_USERNAME?.trim();
    const adminPass = process.env.ADMIN_PASSWORD;
    if (adminUser && adminPass) {
      const existing = await db.query('SELECT COUNT(*)::int AS count FROM admin_users');
      if (existing.rows[0]?.count === 0) {
        const salt = crypto.randomBytes(16).toString('hex');
        const passwordHash = hashPasswordWithSalt(adminPass, salt);
        await db.query(
          `INSERT INTO admin_users (username, password_hash, salt, role)
           VALUES ($1, $2, $3, 'admin')
           ON CONFLICT (username) DO NOTHING`,
          [adminUser, passwordHash, salt]
        );
      }
    }
  })().catch((err) => {
    schemaPromise = null;
    throw err;
  });

  return schemaPromise;
}
