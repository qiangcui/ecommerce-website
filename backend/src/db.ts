import { Pool, PoolClient } from 'pg';

function getPool(): Pool {
  const databaseUrl = process.env.DATABASE_URL;
  if (databaseUrl) {
    const isRender = databaseUrl.includes('dpg-') || databaseUrl.includes('render.com');
    return new Pool({
      connectionString: databaseUrl,
      ssl: isRender ? { rejectUnauthorized: false } : undefined,
      max: 10,
      connectionTimeoutMillis: isRender ? 60000 : 30000,
    });
  }
  return new Pool({
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT || '5432', 10),
    user: process.env.DB_USER || 'postgres',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'clover_ecommerce',
    max: 10,
  });
}

export const pool = getPool();

export interface User {
  id: number;
  email: string;
  full_name: string;
  last_name?: string | null;
  phone?: string | null;
  address?: string | null;
  role: string;
  created_at: string;
}

export interface SessionRow {
  user_id: number;
  email: string;
  expires_at: number;
}

export interface OrderRow {
  id: number;
  order_number: string;
  stripe_payment_intent_id: string | null;
  stripe_customer_id: string | null;
  clover_order_id: string | null;
  customer_email: string;
  customer_name: string | null;
  customer_phone: string | null;
  subtotal: number;
  tax: number;
  total: number;
  currency: string;
  line_items: unknown;
  booking_type: string | null;
  booking_date: string | null;
  booking_time_slot: string | null;
  status: string;
  shipping_address: unknown;
  created_at: string;
  updated_at: string;
}

export interface BookingSlotBlockRow {
  id: number;
  date: string;
  time_slot: string | null;
  created_at: string;
}

// --- Users ---
export async function createUser(
  email: string,
  password: string,
  fullName: string,
  opts?: { last_name?: string | null; phone?: string | null; address?: string | null }
): Promise<User | null> {
  const crypto = require('crypto');
  const hashed = crypto.createHash('sha256').update(password).digest('hex');
  const client = await pool.connect();
  try {
    const r = await client.query(
      `INSERT INTO users (email, password, full_name, last_name, phone, address)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING id, email, full_name, last_name, phone, address, role, created_at`,
      [email, hashed, fullName, opts?.last_name ?? null, opts?.phone ?? null, opts?.address ?? null]
    );
    const row = r.rows[0];
    return row ? mapUserRow(row) : null;
  } catch (e: unknown) {
    if (e && typeof e === 'object' && 'code' in e && (e as { code: string }).code === '23505') throw new Error('Email already exists');
    throw e;
  } finally {
    client.release();
  }
}

function mapUserRow(row: Record<string, unknown>): User {
  return {
    id: row.id as number,
    email: row.email as string,
    full_name: row.full_name as string,
    last_name: row.last_name != null ? (row.last_name as string) : null,
    phone: row.phone != null ? (row.phone as string) : null,
    address: row.address != null ? (row.address as string) : null,
    role: (row.role as string) || 'user',
    created_at: row.created_at as string,
  };
}

export async function getUserByEmail(email: string): Promise<User | null> {
  const client = await pool.connect();
  try {
    const r = await client.query(
      'SELECT id, email, full_name, last_name, phone, address, role, created_at FROM users WHERE email = $1',
      [email]
    );
    const row = r.rows[0];
    return row ? mapUserRow(row) : null;
  } finally {
    client.release();
  }
}

export async function getUserById(id: number): Promise<User | null> {
  const client = await pool.connect();
  try {
    const r = await client.query(
      'SELECT id, email, full_name, last_name, phone, address, role, created_at FROM users WHERE id = $1',
      [id]
    );
    const row = r.rows[0];
    return row ? mapUserRow(row) : null;
  } finally {
    client.release();
  }
}

export async function updateUserProfile(
  userId: number,
  p: { full_name?: string; last_name?: string | null; phone?: string | null; address?: string | null }
): Promise<User | null> {
  const client = await pool.connect();
  try {
    const updates: string[] = [];
    const values: unknown[] = [];
    let i = 1;
    if (p.full_name !== undefined) { updates.push(`full_name = $${i}`); values.push(p.full_name); i++; }
    if (p.last_name !== undefined) { updates.push(`last_name = $${i}`); values.push(p.last_name); i++; }
    if (p.phone !== undefined) { updates.push(`phone = $${i}`); values.push(p.phone); i++; }
    if (p.address !== undefined) { updates.push(`address = $${i}`); values.push(p.address); i++; }
    if (updates.length === 0) return getUserById(userId);
    values.push(userId);
    const r = await client.query(
      `UPDATE users SET ${updates.join(', ')}, updated_at = CURRENT_TIMESTAMP WHERE id = $${i} RETURNING id, email, full_name, last_name, phone, address, role, created_at`,
      values
    );
    const row = r.rows[0];
    return row ? mapUserRow(row) : null;
  } finally {
    client.release();
  }
}

export async function verifyPassword(email: string, password: string): Promise<User | null> {
  const crypto = require('crypto');
  const hashed = crypto.createHash('sha256').update(password).digest('hex');
  const user = await getUserByEmail(email);
  if (!user) return null;
  const client = await pool.connect();
  try {
    const r = await client.query('SELECT password FROM users WHERE email = $1', [email]);
    if (r.rows.length === 0 || r.rows[0].password !== hashed) return null;
    return user;
  } finally {
    client.release();
  }
}

export async function updateUserPassword(userId: number, hashedPassword: string): Promise<void> {
  const client = await pool.connect();
  try {
    await client.query('UPDATE users SET password = $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2', [hashedPassword, userId]);
  } finally {
    client.release();
  }
}

// --- Sessions ---
export async function saveSession(sessionId: string, userId: number, email: string, expiresAt: number): Promise<void> {
  const client = await pool.connect();
  try {
    await client.query(
      `INSERT INTO sessions (session_id, user_id, email, expires_at) VALUES ($1, $2, $3, $4)
       ON CONFLICT (session_id) DO UPDATE SET user_id = $2, email = $3, expires_at = $4`,
      [sessionId, userId, email, expiresAt]
    );
  } finally {
    client.release();
  }
}

export async function getSession(sessionId: string): Promise<SessionRow | null> {
  const client = await pool.connect();
  try {
    const r = await client.query(
      'SELECT user_id, email, expires_at FROM sessions WHERE session_id = $1 AND expires_at > $2',
      [sessionId, Date.now()]
    );
    const row = r.rows[0];
    return row ? { user_id: row.user_id, email: row.email, expires_at: parseInt(String(row.expires_at), 10) } : null;
  } finally {
    client.release();
  }
}

export async function deleteSession(sessionId: string): Promise<void> {
  const client = await pool.connect();
  try {
    await client.query('DELETE FROM sessions WHERE session_id = $1', [sessionId]);
  } finally {
    client.release();
  }
}

// --- Password reset ---
export async function createPasswordResetToken(userId: number, token: string, expiresAt: number): Promise<void> {
  const client = await pool.connect();
  try {
    await client.query('INSERT INTO password_reset_tokens (token, user_id, expires_at) VALUES ($1, $2, $3)', [token, userId, expiresAt]);
  } finally {
    client.release();
  }
}

export async function getUserIdByResetToken(token: string): Promise<number | null> {
  const client = await pool.connect();
  try {
    const r = await client.query('SELECT user_id FROM password_reset_tokens WHERE token = $1 AND expires_at > $2', [token, Date.now()]);
    return r.rows[0] ? r.rows[0].user_id : null;
  } finally {
    client.release();
  }
}

export async function deleteResetToken(token: string): Promise<void> {
  const client = await pool.connect();
  try {
    await client.query('DELETE FROM password_reset_tokens WHERE token = $1', [token]);
  } finally {
    client.release();
  }
}

// --- Orders ---
export async function getOrderByStripePaymentIntentId(piId: string): Promise<OrderRow | null> {
  const client = await pool.connect();
  try {
    const r = await client.query('SELECT * FROM orders WHERE stripe_payment_intent_id = $1', [piId]);
    return r.rows[0] || null;
  } finally {
    client.release();
  }
}

export async function getNextOrderNumber(): Promise<string> {
  const client = await pool.connect();
  try {
    const year = new Date().getFullYear();
    const r = await client.query(
      `SELECT order_number FROM orders WHERE order_number LIKE $1 ORDER BY id DESC LIMIT 1`,
      [`ORD-${year}-%`]
    );
    let seq = 1;
    if (r.rows[0]) {
      const m = r.rows[0].order_number.match(/ORD-\d{4}-(\d+)/);
      if (m) seq = parseInt(m[1], 10) + 1;
    }
    return `ORD-${year}-${String(seq).padStart(5, '0')}`;
  } finally {
    client.release();
  }
}

export interface InsertOrderParams {
  order_number: string;
  stripe_payment_intent_id: string;
  stripe_customer_id?: string | null;
  clover_order_id?: string | null;
  customer_email: string;
  customer_name?: string | null;
  customer_phone?: string | null;
  subtotal: number;
  tax: number;
  total: number;
  currency: string;
  line_items: unknown;
  booking_type?: string | null;
  booking_date?: string | null;
  booking_time_slot?: string | null;
  status?: string;
  shipping_address?: unknown;
}

export async function insertOrder(p: InsertOrderParams): Promise<OrderRow> {
  const client = await pool.connect();
  try {
    const r = await client.query(
      `INSERT INTO orders (
        order_number, stripe_payment_intent_id, stripe_customer_id, clover_order_id,
        customer_email, customer_name, customer_phone, subtotal, tax, total, currency,
        line_items, booking_type, booking_date, booking_time_slot, status, shipping_address
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17)
      RETURNING *`,
      [
        p.order_number,
        p.stripe_payment_intent_id,
        p.stripe_customer_id ?? null,
        p.clover_order_id ?? null,
        p.customer_email,
        p.customer_name ?? null,
        p.customer_phone ?? null,
        p.subtotal,
        p.tax,
        p.total,
        p.currency,
        JSON.stringify(p.line_items),
        p.booking_type ?? null,
        p.booking_date ?? null,
        p.booking_time_slot ?? null,
        p.status ?? 'paid',
        p.shipping_address ? JSON.stringify(p.shipping_address) : null,
      ]
    );
    return r.rows[0];
  } finally {
    client.release();
  }
}

export async function listOrders(limit: number, offset: number, filters?: { date?: string; status?: string; customer_email?: string }): Promise<OrderRow[]> {
  const client = await pool.connect();
  try {
    let q = 'SELECT * FROM orders WHERE 1=1';
    const params: unknown[] = [];
    let i = 1;
    if (filters?.date) {
      q += ` AND DATE(created_at) = $${i}`;
      params.push(filters.date);
      i++;
    }
    if (filters?.status) {
      q += ` AND status = $${i}`;
      params.push(filters.status);
      i++;
    }
    if (filters?.customer_email) {
      q += ` AND LOWER(customer_email) = LOWER($${i})`;
      params.push(filters.customer_email);
      i++;
    }
    q += ` ORDER BY created_at DESC LIMIT $${i} OFFSET $${i + 1}`;
    params.push(limit, offset);
    const r = await client.query(q, params);
    return r.rows;
  } finally {
    client.release();
  }
}

export interface CustomerFromOrders {
  email: string;
  name: string;
  order_count: number;
  total_spent: number;
  first_order_at: string;
}

export async function getCustomersFromOrders(limit: number, offset: number): Promise<CustomerFromOrders[]> {
  const client = await pool.connect();
  try {
    const r = await client.query(
      `SELECT customer_email AS email, MAX(customer_name) AS name,
        COUNT(*)::int AS order_count, SUM(total)::bigint AS total_spent, MIN(created_at)::text AS first_order_at
       FROM orders WHERE status != $1
       GROUP BY customer_email
       ORDER BY total_spent DESC
       LIMIT $2 OFFSET $3`,
      ['cancelled', limit, offset]
    );
    return r.rows.map((row: { email: string; name: string | null; order_count: number; total_spent: string; first_order_at: string }) => ({
      email: row.email,
      name: row.name || row.email,
      order_count: row.order_count,
      total_spent: parseInt(String(row.total_spent || 0), 10) / 100,
      first_order_at: row.first_order_at,
    }));
  } finally {
    client.release();
  }
}

export async function updateOrderStatus(orderId: number, status: string): Promise<OrderRow | null> {
  const client = await pool.connect();
  try {
    const r = await client.query('UPDATE orders SET status = $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2 RETURNING *', [status, orderId]);
    return r.rows[0] || null;
  } finally {
    client.release();
  }
}

export async function getOrdersWithBooking(): Promise<OrderRow[]> {
  const client = await pool.connect();
  try {
    const r = await client.query('SELECT * FROM orders WHERE booking_date IS NOT NULL AND status != $1 ORDER BY booking_date, booking_time_slot', ['cancelled']);
    return r.rows;
  } finally {
    client.release();
  }
}

export async function getOrderStats(): Promise<{ count: number; revenue: number }> {
  const client = await pool.connect();
  try {
    const countR = await client.query('SELECT COUNT(*)::int AS c FROM orders WHERE status != $1', ['cancelled']);
    const revR = await client.query('SELECT COALESCE(SUM(total), 0)::bigint AS rev FROM orders WHERE status != $1', ['cancelled']);
    return {
      count: countR.rows[0]?.c ?? 0,
      revenue: parseInt(String(revR.rows[0]?.rev ?? 0), 10),
    };
  } finally {
    client.release();
  }
}

// --- Availability: orders with booking on date + booking_slot_blocks ---
export async function getBookedSlotsForDate(date: string): Promise<Set<string>> {
  const client = await pool.connect();
  try {
    const r = await client.query(
      'SELECT booking_time_slot FROM orders WHERE booking_date = $1 AND status != $2 AND booking_time_slot IS NOT NULL',
      [date, 'cancelled']
    );
    const set = new Set<string>();
    for (const row of r.rows) if (row.booking_time_slot) set.add(row.booking_time_slot);
    return set;
  } finally {
    client.release();
  }
}

export async function getBlockedSlotsForDate(date: string): Promise<{ fullDay: boolean; slots: Set<string> }> {
  const client = await pool.connect();
  try {
    const r = await client.query('SELECT time_slot FROM booking_slot_blocks WHERE date = $1', [date]);
    let fullDay = false;
    const slots = new Set<string>();
    for (const row of r.rows) {
      if (row.time_slot == null) fullDay = true;
      else slots.add(row.time_slot);
    }
    return { fullDay, slots };
  } finally {
    client.release();
  }
}

// --- Booking slot blocks ---
export async function listBookingBlocks(dateFrom?: string, dateTo?: string): Promise<BookingSlotBlockRow[]> {
  const client = await pool.connect();
  try {
    let q = 'SELECT * FROM booking_slot_blocks WHERE 1=1';
    const params: unknown[] = [];
    let i = 1;
    if (dateFrom) { q += ` AND date >= $${i}`; params.push(dateFrom); i++; }
    if (dateTo) { q += ` AND date <= $${i}`; params.push(dateTo); i++; }
    q += ' ORDER BY date, time_slot';
    const r = await client.query(q, params);
    return r.rows;
  } finally {
    client.release();
  }
}

export async function insertBookingBlock(date: string, timeSlot: string | null): Promise<BookingSlotBlockRow> {
  const client = await pool.connect();
  try {
    const r = await client.query(
      'INSERT INTO booking_slot_blocks (date, time_slot) VALUES ($1, $2) RETURNING *',
      [date, timeSlot]
    );
    return r.rows[0];
  } finally {
    client.release();
  }
}

export async function deleteBookingBlock(date: string, timeSlot?: string | null): Promise<number> {
  const client = await pool.connect();
  try {
    if (timeSlot !== undefined && timeSlot !== null) {
      const r = await client.query('DELETE FROM booking_slot_blocks WHERE date = $1 AND time_slot = $2', [date, timeSlot]);
      return r.rowCount ?? 0;
    }
    const r = await client.query('DELETE FROM booking_slot_blocks WHERE date = $1 AND time_slot IS NULL', [date]);
    return r.rowCount ?? 0;
  } finally {
    client.release();
  }
}

// --- Product categories ---
export interface ProductCategoryRow {
  id: number;
  name: string;
  created_at: string;
}

export async function listProductCategories(): Promise<ProductCategoryRow[]> {
  const client = await pool.connect();
  try {
    const r = await client.query('SELECT * FROM product_categories ORDER BY name');
    return r.rows;
  } finally {
    client.release();
  }
}

export async function findOrCreateCategory(name: string): Promise<number> {
  const client = await pool.connect();
  try {
    let r = await client.query('SELECT id FROM product_categories WHERE name = $1', [name]);
    if (r.rows[0]) return r.rows[0].id;
    await client.query(
      'INSERT INTO product_categories (name) VALUES ($1) ON CONFLICT (name) DO NOTHING',
      [name]
    );
    r = await client.query('SELECT id FROM product_categories WHERE name = $1', [name]);
    return r.rows[0]?.id ?? 0;
  } finally {
    client.release();
  }
}

// --- Products ---
export interface ProductRow {
  id: number;
  name: string;
  price: number;
  category_id: number | null;
  category: string;
  image: string | null;
  description: string | null;
  clover_id: string | null;
  created_at: string;
  updated_at: string;
}

export async function listProducts(limit?: number, offset?: number): Promise<ProductRow[]> {
  const client = await pool.connect();
  try {
    const lim = limit ?? 100;
    const off = offset ?? 0;
    const r = await client.query(
      `SELECT p.*, COALESCE(c.name, p.category) AS category
       FROM products p
       LEFT JOIN product_categories c ON p.category_id = c.id
       ORDER BY p.created_at DESC LIMIT $1 OFFSET $2`,
      [lim, off]
    );
    return r.rows;
  } finally {
    client.release();
  }
}

export async function createProduct(p: {
  name: string;
  price: number;
  category?: string;
  image?: string;
  description?: string;
  clover_id?: string;
}): Promise<ProductRow> {
  const client = await pool.connect();
  try {
    const categoryName = p.category ?? 'Uncategorized';
    const categoryId = await findOrCreateCategory(categoryName);
    const r = await client.query(
      `INSERT INTO products (name, price, category_id, category, image, description, clover_id)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       RETURNING *`,
      [
        p.name,
        p.price,
        categoryId,
        categoryName,
        p.image ?? null,
        p.description ?? null,
        p.clover_id ?? null,
      ]
    );
    const row = r.rows[0];
    return { ...row, category: row.category ?? categoryName };
  } finally {
    client.release();
  }
}

export async function getProductById(id: number): Promise<ProductRow | null> {
  const client = await pool.connect();
  try {
    const r = await client.query('SELECT * FROM products WHERE id = $1', [id]);
    return r.rows[0] ?? null;
  } finally {
    client.release();
  }
}

export async function getProductByCloverId(cloverId: string): Promise<ProductRow | null> {
  const client = await pool.connect();
  try {
    const r = await client.query('SELECT * FROM products WHERE clover_id = $1', [cloverId]);
    return r.rows[0] ?? null;
  } finally {
    client.release();
  }
}

export async function updateProduct(
  id: number,
  p: { name?: string; price?: number; category?: string; image?: string; description?: string; clover_id?: string }
): Promise<ProductRow | null> {
  const client = await pool.connect();
  try {
    const updates: string[] = [];
    const values: unknown[] = [];
    let i = 1;
    if (p.name !== undefined) { updates.push(`name = $${i}`); values.push(p.name); i++; }
    if (p.price !== undefined) { updates.push(`price = $${i}`); values.push(p.price); i++; }
    if (p.category !== undefined) {
      const categoryId = await findOrCreateCategory(p.category);
      updates.push(`category_id = $${i}`); values.push(categoryId); i++;
      updates.push(`category = $${i}`); values.push(p.category); i++;
    }
    if (p.image !== undefined) { updates.push(`image = $${i}`); values.push(p.image); i++; }
    if (p.description !== undefined) { updates.push(`description = $${i}`); values.push(p.description); i++; }
    if (p.clover_id !== undefined) { updates.push(`clover_id = $${i}`); values.push(p.clover_id); i++; }
    if (updates.length === 0) return (await getProductById(id)) as ProductRow | null;
    values.push(id);
    const r = await client.query(
      `UPDATE products SET ${updates.join(', ')}, updated_at = CURRENT_TIMESTAMP WHERE id = $${i} RETURNING *`,
      values
    );
    const row = r.rows[0];
    if (!row) return null;
    const catRow = await client.query('SELECT name FROM product_categories WHERE id = $1', [row.category_id]);
    return { ...row, category: catRow.rows[0]?.name ?? row.category ?? 'Uncategorized' };
  } finally {
    client.release();
  }
}

export async function deleteProduct(id: number): Promise<boolean> {
  const client = await pool.connect();
  try {
    const r = await client.query('DELETE FROM products WHERE id = $1', [id]);
    return (r.rowCount ?? 0) > 0;
  } finally {
    client.release();
  }
}

/** Upsert a product from Clover so Clover items are stored in DB with correct category. */
export async function upsertProductFromClover(p: {
  clover_id: string;
  name: string;
  price: number;
  category: string;
}): Promise<ProductRow> {
  const client = await pool.connect();
  try {
    const categoryId = await findOrCreateCategory(p.category);
    const r = await client.query(
      `INSERT INTO products (name, price, category_id, category, clover_id)
       VALUES ($1, $2, $3, $4, $5)
       ON CONFLICT (clover_id) DO UPDATE SET
         name = EXCLUDED.name,
         price = EXCLUDED.price,
         category_id = EXCLUDED.category_id,
         category = EXCLUDED.category,
         updated_at = CURRENT_TIMESTAMP
       RETURNING *`,
      [p.name, p.price, categoryId, p.category, p.clover_id]
    );
    const row = r.rows[0];
    return { ...row, category: row.category ?? p.category };
  } finally {
    client.release();
  }
}

export async function runMigrations(): Promise<void> {
  const fs = require('fs');
  const path = require('path');
  const sqlPath = path.join(__dirname, '..', 'sql', 'schema.sql');
  const sql = fs.readFileSync(sqlPath, 'utf8');
  const client = await pool.connect();
  try {
    await client.query(sql);
  } finally {
    client.release();
  }
}
