import crypto from 'node:crypto';
import cors from 'cors';
import express from 'express';
import {
  clearSessionCookie,
  getSessionFromRequest,
  requireAdmin,
  setSessionCookie,
  signSessionToken,
  verifyPassword,
} from './auth.js';
import { ensureSchema, getPool, hashPasswordWithSalt } from './db.js';

const app = express();

// Simple in-memory rate limit map for login attempts
const loginAttempts = new Map();
const MAX_LOGIN_ATTEMPTS = 6;
const LOCKOUT_MS = 60 * 1000;

app.use(
  cors({
    origin: true,
    credentials: true,
  })
);
app.use(express.json({ limit: '1mb' }));

// Ensure NeonDB schema exists before handling API routes
app.use('/api', async (req, res, next) => {
  try {
    await ensureSchema();
    next();
  } catch (error) {
    console.error('Database initialization error:', error.message);
    res.status(503).json({
      error: 'Database is not configured or unreachable.',
    });
  }
});

app.get('/api/health', async (req, res) => {
  await getPool().query('SELECT 1');
  res.json({ ok: true, db: 'connected' });
});

// Auth routes
app.get('/api/auth/me', (req, res) => {
  const session = getSessionFromRequest(req);
  if (!session) {
    return res.json({ role: 'general', username: null });
  }
  return res.json({ role: session.role, username: session.username });
});

app.post('/api/auth/login', async (req, res) => {
  const clientIp =
    (typeof req.headers['x-forwarded-for'] === 'string' &&
      req.headers['x-forwarded-for'].split(',')[0].trim()) ||
    req.socket?.remoteAddress ||
    'unknown';

  const now = Date.now();
  const attempt = loginAttempts.get(clientIp);
  if (attempt && now < attempt.lockedUntil) {
    const waitSeconds = Math.ceil((attempt.lockedUntil - now) / 1000);
    return res.status(429).json({
      error: `Too many failed attempts. Try again in ${waitSeconds}s.`,
      waitSeconds,
    });
  }

  const username = typeof req.body?.username === 'string' ? req.body.username.trim() : '';
  const password = typeof req.body?.password === 'string' ? req.body.password : '';

  if (!username || !password) {
    return res.status(400).json({ error: 'Username and password are required.' });
  }

  const db = getPool();
  const result = await db.query(
    'SELECT username, password_hash, salt, role FROM admin_users WHERE username = $1 LIMIT 1',
    [username]
  );

  const user = result.rows[0];
  const valid = user && verifyPassword(password, user.salt, user.password_hash);

  if (!valid) {
    const nextCount = (attempt?.count || 0) + 1;
    if (nextCount >= MAX_LOGIN_ATTEMPTS) {
      loginAttempts.set(clientIp, { count: 0, lockedUntil: now + LOCKOUT_MS });
      return res.status(429).json({
        error: 'Too many failed attempts. Please wait 60 seconds.',
        waitSeconds: 60,
      });
    }
    loginAttempts.set(clientIp, { count: nextCount, lockedUntil: 0 });
    return res.status(401).json({ error: 'Invalid username or password.' });
  }

  loginAttempts.delete(clientIp);
  const token = signSessionToken({ username: user.username, role: user.role });
  setSessionCookie(req, res, token);
  return res.json({ ok: true, role: user.role, username: user.username });
});

app.post('/api/auth/logout', (req, res) => {
  clearSessionCookie(req, res);
  return res.json({ ok: true, role: 'general' });
});

// Site content routes
app.get('/api/content', async (req, res) => {
  const db = getPool();
  const result = await db.query(
    "SELECT data, updated_at FROM site_content WHERE id = 'main' LIMIT 1"
  );
  if (result.rows.length === 0) {
    return res.json({ data: null, updatedAt: null });
  }
  return res.json({
    data: result.rows[0].data,
    updatedAt: result.rows[0].updated_at,
  });
});

app.put('/api/content', requireAdmin, async (req, res) => {
  const payload = req.body?.data;
  if (!payload || typeof payload !== 'object' || !payload.bn || !payload.en) {
    return res.status(400).json({ error: 'Valid bilingual data object (bn & en) is required.' });
  }

  const db = getPool();
  const result = await db.query(
    `INSERT INTO site_content (id, data, updated_at)
     VALUES ('main', $1::jsonb, NOW())
     ON CONFLICT (id)
     DO UPDATE SET data = EXCLUDED.data, updated_at = NOW()
     RETURNING updated_at`,
    [JSON.stringify(payload)]
  );

  return res.json({ ok: true, updatedAt: result.rows[0].updated_at });
});

app.post('/api/content/reset', requireAdmin, async (req, res) => {
  const db = getPool();
  await db.query("DELETE FROM site_content WHERE id = 'main'");
  return res.json({ ok: true });
});

// Citizen messages routes
app.post('/api/messages', async (req, res) => {
  const name = typeof req.body?.name === 'string' ? req.body.name.trim() : '';
  const phone = typeof req.body?.phone === 'string' ? req.body.phone.trim() : '';
  const ward = typeof req.body?.ward === 'string' ? req.body.ward.trim() : '';
  const topic = typeof req.body?.topic === 'string' ? req.body.topic.trim() : '';
  const message = typeof req.body?.message === 'string' ? req.body.message.trim() : '';

  if (!name || !phone || !message) {
    return res.status(400).json({ error: 'Name, phone, and message are required.' });
  }

  const db = getPool();
  const result = await db.query(
    `INSERT INTO citizen_messages (name, phone, ward, topic, message)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING id, name, phone, ward, topic, message, status, created_at`,
    [name.slice(0, 120), phone.slice(0, 40), ward.slice(0, 100), topic.slice(0, 120), message.slice(0, 2500)]
  );

  const row = result.rows[0];
  return res.status(201).json({
    ok: true,
    item: {
      id: row.id,
      name: row.name,
      phone: row.phone,
      ward: row.ward,
      topic: row.topic,
      message: row.message,
      status: row.status,
      createdAt: row.created_at,
    },
  });
});

app.get('/api/messages', requireAdmin, async (req, res) => {
  const db = getPool();
  const result = await db.query(
    `SELECT id, name, phone, ward, topic, message, status, created_at
     FROM citizen_messages
     ORDER BY created_at DESC
     LIMIT 200`
  );
  return res.json({
    items: result.rows.map((row) => ({
      id: row.id,
      name: row.name,
      phone: row.phone,
      ward: row.ward,
      topic: row.topic,
      message: row.message,
      status: row.status,
      createdAt: row.created_at,
    })),
  });
});

app.delete('/api/messages/:id', requireAdmin, async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: 'Invalid message id.' });
  }
  const db = getPool();
  await db.query('DELETE FROM citizen_messages WHERE id = $1', [id]);
  return res.json({ ok: true });
});

app.delete('/api/messages', requireAdmin, async (req, res) => {
  const db = getPool();
  await db.query('DELETE FROM citizen_messages');
  return res.json({ ok: true });
});

// Admin account management routes (Admin only)
app.get('/api/admins', requireAdmin, async (req, res) => {
  const db = getPool();
  const result = await db.query(
    `SELECT id, username, role, created_at
     FROM admin_users
     ORDER BY id ASC`
  );
  return res.json({
    items: result.rows.map((row) => ({
      id: row.id,
      username: row.username,
      role: row.role,
      createdAt: row.created_at,
    })),
  });
});

app.post('/api/admins', requireAdmin, async (req, res) => {
  const username = typeof req.body?.username === 'string' ? req.body.username.trim() : '';
  const password = typeof req.body?.password === 'string' ? req.body.password : '';

  if (!/^[a-zA-Z0-9._-]{3,40}$/.test(username)) {
    return res.status(400).json({
      error: 'Username must be 3-40 characters (letters, numbers, ., _, -).',
    });
  }
  if (password.length < 6) {
    return res.status(400).json({
      error: 'Password must be at least 6 characters long.',
    });
  }

  const db = getPool();
  const existing = await db.query('SELECT id FROM admin_users WHERE username = $1 LIMIT 1', [
    username,
  ]);
  if (existing.rows.length > 0) {
    return res.status(409).json({ error: 'An admin with this username already exists.' });
  }

  const salt = crypto.randomBytes(16).toString('hex');
  const passwordHash = hashPasswordWithSalt(password, salt);

  const inserted = await db.query(
    `INSERT INTO admin_users (username, password_hash, salt, role)
     VALUES ($1, $2, $3, 'admin')
     RETURNING id, username, role, created_at`,
    [username, passwordHash, salt]
  );

  const row = inserted.rows[0];
  return res.status(201).json({
    ok: true,
    admin: {
      id: row.id,
      username: row.username,
      role: row.role,
      createdAt: row.created_at,
    },
  });
});

app.delete('/api/admins/:id', requireAdmin, async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: 'Invalid admin id.' });
  }

  const db = getPool();
  const targetRes = await db.query('SELECT id, username FROM admin_users WHERE id = $1 LIMIT 1', [
    id,
  ]);
  const target = targetRes.rows[0];
  if (!target) {
    return res.status(404).json({ error: 'Admin user not found.' });
  }

  if (target.username === req.user.username) {
    return res.status(400).json({ error: 'You cannot delete your own active admin account.' });
  }

  const countRes = await db.query('SELECT COUNT(*)::int AS count FROM admin_users');
  if ((countRes.rows[0]?.count || 0) <= 1) {
    return res.status(400).json({ error: 'Cannot delete the last remaining admin account.' });
  }

  await db.query('DELETE FROM admin_users WHERE id = $1', [id]);
  return res.json({ ok: true });
});

function decodeXmlEntities(str) {
  return str
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'");
}

async function resolveYouTubeChannelId(rawInput) {
  const input = rawInput.trim();
  const directIdMatch = input.match(/(?:^|\/channel\/)(UC[a-zA-Z0-9_-]{22})(?:[/?#]|$)/);
  if (directIdMatch) {
    return directIdMatch[1];
  }

  let targetPath;
  if (input.startsWith('@')) {
    targetPath = `/${input.split(/[/?#]/)[0]}`;
  } else {
    let parsedUrl;
    try {
      parsedUrl = new URL(input.startsWith('http') ? input : `https://${input}`);
    } catch {
      return null;
    }
    const host = parsedUrl.hostname.toLowerCase();
    if (host !== 'youtube.com' && host !== 'www.youtube.com' && host !== 'm.youtube.com') {
      return null;
    }
    targetPath = parsedUrl.pathname;
  }

  const safeUrl = `https://www.youtube.com${targetPath}`;
  const pageRes = await fetch(safeUrl, {
    headers: {
      'User-Agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
      'Accept-Language': 'en-US,en;q=0.9',
    },
    signal: AbortSignal.timeout(10000),
  });
  if (!pageRes.ok) {
    return null;
  }
  const html = await pageRes.text();
  const match =
    html.match(/"externalId":"(UC[a-zA-Z0-9_-]{22})"/) ||
    html.match(/"channelId":"(UC[a-zA-Z0-9_-]{22})"/) ||
    html.match(/https:\/\/www\.youtube\.com\/channel\/(UC[a-zA-Z0-9_-]{22})/);

  return match ? match[1] : null;
}

app.post('/api/youtube/import', requireAdmin, async (req, res) => {
  const channelInput = typeof req.body?.channel === 'string' ? req.body.channel.trim() : '';
  if (!channelInput) {
    return res.status(400).json({ error: 'Please provide a YouTube channel URL, @handle, or UC channel ID.' });
  }

  const channelId = await resolveYouTubeChannelId(channelInput);
  if (!channelId) {
    return res.status(400).json({
      error: 'Could not find a valid YouTube channel ID from that link or handle.',
    });
  }

  const feedUrl = `https://www.youtube.com/feeds/videos.xml?channel_id=${encodeURIComponent(channelId)}`;
  const feedRes = await fetch(feedUrl, { signal: AbortSignal.timeout(10000) });
  if (!feedRes.ok) {
    return res.status(502).json({ error: 'Failed to load YouTube channel RSS feed.' });
  }

  const xml = await feedRes.text();
  const channelTitleMatch = xml.match(/<author>\s*<name>([^<]+)<\/name>/);
  const channelTitle = channelTitleMatch ? decodeXmlEntities(channelTitleMatch[1].trim()) : '';

  const entryMatches = xml.match(/<entry>[\s\S]*?<\/entry>/g) || [];
  const videos = [];

  for (const entry of entryMatches.slice(0, 15)) {
    const idMatch = entry.match(/<yt:videoId>([^<]+)<\/yt:videoId>/);
    const titleMatch = entry.match(/<title>([^<]+)<\/title>/);
    const pubMatch = entry.match(/<published>([^<]+)<\/published>/);

    if (!idMatch) continue;
    const videoId = idMatch[1].trim();
    const title = titleMatch ? decodeXmlEntities(titleMatch[1].trim()) : 'YouTube Video';
    const publishedAt = pubMatch ? pubMatch[1].trim() : new Date().toISOString();

    videos.push({
      id: videoId,
      videoId,
      title,
      publishedAt,
      thumbnail: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
      url: `https://www.youtube.com/watch?v=${videoId}`,
    });
  }

  return res.json({
    ok: true,
    channelId,
    channelTitle,
    channelUrl: `https://www.youtube.com/channel/${channelId}`,
    videos,
  });
});

app.use((err, req, res, next) => {
  if (res.headersSent) return next(err);
  console.error('Unhandled server error:', err);
  return res.status(500).json({ error: 'Internal server error.' });
});

export default app;
