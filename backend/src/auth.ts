import { Request, Response, Application } from 'express';
import * as crypto from 'crypto';
import * as db from './db';

const SESSION_TTL_MS = 20 * 60 * 1000; // 20 minutes

const sessions = new Map<string, { userId: number; email: string; expires: number }>();

function getSessionIdFromRequest(req: Request): string | undefined {
  return (req.cookies?.sessionId as string) || (req.headers['x-session-id'] as string);
}

export async function getCurrentUser(req: Request): Promise<{ userId: number; email: string } | null> {
  const sessionId = getSessionIdFromRequest(req);
  if (!sessionId) return null;
  let session = sessions.get(sessionId);
  if (!session || session.expires < Date.now()) {
    sessions.delete(sessionId);
    const row = await db.getSession(sessionId);
    if (row) {
      session = { userId: row.user_id, email: row.email, expires: row.expires_at };
      sessions.set(sessionId, session);
      return { userId: session.userId, email: session.email };
    }
    return null;
  }
  return { userId: session.userId, email: session.email };
}

function cookieOpts() {
  return {
    httpOnly: true,
    sameSite: 'lax' as const,
    maxAge: SESSION_TTL_MS,
    secure: process.env.NODE_ENV === 'production',
  };
}

export function setupAuthRoutes(app: Application): void {
  app.post('/api/auth/signup', async (req: Request, res: Response) => {
    try {
      const { email, password, fullName, full_name, last_name, phone, address } = req.body;
      const fullNameValue = fullName || full_name;
      if (!email || !password || !fullNameValue) {
        return res.status(400).json({ success: false, error: 'Email, password, and full name are required' });
      }
      const user = await db.createUser(email, password, fullNameValue, {
        last_name: last_name != null ? String(last_name) : null,
        phone: phone != null ? String(phone) : null,
        address: address != null ? String(address) : null,
      });
      if (!user) return res.status(500).json({ success: false, error: 'Failed to create user' });

      const sessionId = crypto.randomBytes(32).toString('hex');
      const expires = Date.now() + SESSION_TTL_MS;
      sessions.set(sessionId, { userId: user.id, email: user.email, expires });
      await db.saveSession(sessionId, user.id, user.email, expires);

      res.cookie('sessionId', sessionId, cookieOpts());
      res.json({
        success: true,
        user: { id: user.id, email: user.email, full_name: user.full_name, last_name: user.last_name, phone: user.phone, address: user.address, role: user.role },
        sessionId,
      });
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : 'Failed to create account';
      res.status(400).json({ success: false, error: msg });
    }
  });

  app.post('/api/auth/login', async (req: Request, res: Response) => {
    try {
      const { email, password } = req.body;
      if (!email || !password) {
        return res.status(400).json({ success: false, error: 'Email and password are required' });
      }
      const user = await db.verifyPassword(email, password);
      if (!user) return res.status(401).json({ success: false, error: 'Invalid email or password' });

      const sessionId = crypto.randomBytes(32).toString('hex');
      const expires = Date.now() + SESSION_TTL_MS;
      sessions.set(sessionId, { userId: user.id, email: user.email, expires });
      await db.saveSession(sessionId, user.id, user.email, expires);

      res.cookie('sessionId', sessionId, cookieOpts());
      res.json({
        success: true,
        user: { id: user.id, email: user.email, full_name: user.full_name, last_name: user.last_name, phone: user.phone, address: user.address, role: user.role },
        sessionId,
      });
    } catch (_e) {
      res.status(500).json({ success: false, error: 'Login failed' });
    }
  });

  app.post('/api/auth/logout', async (req: Request, res: Response) => {
    const sessionId = getSessionIdFromRequest(req);
    if (sessionId) {
      sessions.delete(sessionId);
      await db.deleteSession(sessionId);
    }
    res.clearCookie('sessionId', { httpOnly: true, sameSite: 'lax' });
    res.json({ success: true });
  });

  app.get('/api/auth/me', async (req: Request, res: Response) => {
    try {
      const sessionId = getSessionIdFromRequest(req);
      if (!sessionId) return res.json({ success: false, user: null });

      let session = sessions.get(sessionId);
      if (!session || session.expires < Date.now()) {
        sessions.delete(sessionId);
        const row = await db.getSession(sessionId);
        if (row) {
          session = { userId: row.user_id, email: row.email, expires: row.expires_at };
          sessions.set(sessionId, session);
        }
      }
      if (!session || session.expires < Date.now()) return res.json({ success: false, user: null });

      const user = await db.getUserByEmail(session.email);
      if (!user) return res.json({ success: false, user: null });
      res.json({
        success: true,
        user: { id: user.id, email: user.email, full_name: user.full_name, last_name: user.last_name, phone: user.phone, address: user.address, role: user.role },
        sessionId,
      });
    } catch (_e) {
      res.status(500).json({ success: false, error: 'Server error' });
    }
  });

  app.patch('/api/auth/me', async (req: Request, res: Response) => {
    try {
      const sessionId = getSessionIdFromRequest(req);
      if (!sessionId) return res.status(401).json({ success: false, error: 'Not authenticated' });
      let session = sessions.get(sessionId);
      if (!session || session.expires < Date.now()) {
        sessions.delete(sessionId);
        const row = await db.getSession(sessionId);
        if (!row) return res.status(401).json({ success: false, error: 'Not authenticated' });
        session = { userId: row.user_id, email: row.email, expires: row.expires_at };
        sessions.set(sessionId, session);
      }
      const updates: { full_name?: string; last_name?: string | null; phone?: string | null; address?: string | null } = {};
      const body = req.body && typeof req.body === 'object' ? req.body : {};
      const { full_name, last_name, phone, address } = body;
      if (full_name !== undefined) updates.full_name = String(full_name);
      if (last_name !== undefined) updates.last_name = last_name == null ? null : String(last_name);
      if (phone !== undefined) updates.phone = phone == null ? null : String(phone);
      if (address !== undefined) updates.address = address == null ? null : String(address);
      if (Object.keys(updates).length === 0) {
        const user = await db.getUserById(session.userId);
        if (!user) return res.status(500).json({ success: false, error: 'User not found' });
        return res.json({
          success: true,
          user: { id: user.id, email: user.email, full_name: user.full_name, last_name: user.last_name, phone: user.phone, address: user.address, role: user.role },
        });
      }
      const user = await db.updateUserProfile(session.userId, updates);
      if (!user) return res.status(500).json({ success: false, error: 'Update failed' });
      res.json({
        success: true,
        user: { id: user.id, email: user.email, full_name: user.full_name, last_name: user.last_name, phone: user.phone, address: user.address, role: user.role },
      });
    } catch (e: unknown) {
      console.error('PATCH /api/auth/me error:', e);
      res.status(500).json({ success: false, error: e instanceof Error ? e.message : 'Server error' });
    }
  });

  app.post('/api/auth/forgot-password', async (req: Request, res: Response) => {
    try {
      const { email } = req.body;
      if (!email || typeof email !== 'string') {
        return res.status(400).json({ success: false, error: 'Email is required' });
      }
      const user = await db.getUserByEmail(email.trim());
      const baseUrl = (process.env.APP_URL || `${req.protocol}://${req.get('host') || ''}`).replace(/\/$/, '');
      if (user) {
        const token = crypto.randomBytes(32).toString('hex');
        const expiresAt = Date.now() + 60 * 60 * 1000;
        await db.createPasswordResetToken(user.id, token, expiresAt);
        const resetLink = `${baseUrl}/?reset=${token}`;
        // Optional: send email via nodemailer if configured
      }
      res.json({
        success: true,
        message: "If an account exists with that email, you'll receive password reset instructions shortly.",
      });
    } catch (_e) {
      res.status(500).json({ success: false, error: 'Something went wrong. Please try again.' });
    }
  });

  app.post('/api/auth/reset-password', async (req: Request, res: Response) => {
    try {
      const { token, newPassword } = req.body;
      if (!token || !newPassword || typeof newPassword !== 'string') {
        return res.status(400).json({ success: false, error: 'Token and new password are required' });
      }
      if (newPassword.length < 6) {
        return res.status(400).json({ success: false, error: 'Password must be at least 6 characters' });
      }
      const userId = await db.getUserIdByResetToken(token);
      if (!userId) {
        return res.status(400).json({ success: false, error: 'Invalid or expired reset link. Please request a new one.' });
      }
      const hashed = crypto.createHash('sha256').update(newPassword).digest('hex');
      await db.updateUserPassword(userId, hashed);
      await db.deleteResetToken(token);
      res.json({ success: true, message: 'Password updated. You can sign in with your new password.' });
    } catch (_e) {
      res.status(500).json({ success: false, error: 'Something went wrong. Please try again.' });
    }
  });
}
