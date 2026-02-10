import { Application, Request, Response } from 'express';
import * as db from '../db';
import * as clover from '../clover-client';
import { runCloverSync } from '../clover-sync';
import { getCurrentUser } from '../auth';

function requireAuth(getUser: typeof getCurrentUser) {
  return async (req: Request, res: Response, next: () => void) => {
    const user = await getUser(req);
    if (!user) {
      res.status(401).json({ success: false, error: 'Not authenticated' });
      return;
    }
    (req as Request & { user: { userId: number; email: string } }).user = user;
    next();
  };
}

export function setupDashboardRoutes(app: Application, getUser: typeof getCurrentUser): void {
  const auth = requireAuth(getUser);

  // GET /api/dashboard/ecommerce/orders – merchant: all orders; customer: own orders by email
  app.get('/api/dashboard/ecommerce/orders', auth, async (req: Request, res: Response) => {
    try {
      const limit = Math.min(parseInt(req.query.limit as string) || 50, 100);
      const offset = parseInt(req.query.offset as string) || 0;
      const date = req.query.date as string | undefined;
      const status = req.query.status as string | undefined;
      const user = (req as Request & { user: { userId: number; email: string } }).user;
      const userRow = await db.getUserByEmail(user.email);
      // Customers see only their orders (by customer_email = user email)
      const customerEmail = userRow?.role === 'user' ? user.email : undefined;
      const orders = await db.listOrders(limit, offset, { date, status, customer_email: customerEmail });
      res.json({ orders });
    } catch (e: unknown) {
      console.error('GET /api/dashboard/ecommerce/orders', e);
      res.status(500).json({ error: 'Failed to list orders' });
    }
  });

  // GET /api/dashboard/ecommerce/customers – aggregated from orders (merchant/admin only)
  app.get('/api/dashboard/ecommerce/customers', auth, async (req: Request, res: Response) => {
    try {
      const user = (req as Request & { user: { userId: number; email: string } }).user;
      const userRow = await db.getUserByEmail(user.email);
      if (userRow?.role !== 'merchant' && userRow?.role !== 'admin') {
        return res.status(403).json({ error: 'Forbidden' });
      }
      const limit = Math.min(parseInt(req.query.limit as string) || 50, 200);
      const offset = parseInt(req.query.offset as string) || 0;
      const customers = await db.getCustomersFromOrders(limit, offset);
      res.json({ customers });
    } catch (e: unknown) {
      console.error('GET /api/dashboard/ecommerce/customers', e);
      res.status(500).json({ error: 'Failed to list customers' });
    }
  });

  // PATCH /api/dashboard/ecommerce/orders/:id – update order status (merchant/admin only)
  app.patch('/api/dashboard/ecommerce/orders/:id', auth, async (req: Request, res: Response) => {
    try {
      const user = (req as Request & { user: { userId: number; email: string } }).user;
      const userRow = await db.getUserByEmail(user.email);
      if (userRow?.role !== 'merchant' && userRow?.role !== 'admin') {
        return res.status(403).json({ error: 'Forbidden' });
      }
      const id = parseInt(req.params.id, 10);
      const { status } = req.body;
      if (!status || typeof status !== 'string') {
        return res.status(400).json({ error: 'status is required' });
      }
      const order = await db.updateOrderStatus(id, status);
      if (!order) return res.status(404).json({ error: 'Order not found' });
      res.json({ order });
    } catch (e: unknown) {
      console.error('PATCH /api/dashboard/ecommerce/orders/:id', e);
      res.status(500).json({ error: 'Failed to update order' });
    }
  });

  // GET /api/dashboard/ecommerce/stats
  app.get('/api/dashboard/ecommerce/stats', auth, async (_req: Request, res: Response) => {
    try {
      const stats = await db.getOrderStats();
      res.json(stats);
    } catch (e: unknown) {
      console.error('GET /api/dashboard/ecommerce/stats', e);
      res.status(500).json({ error: 'Failed to get stats' });
    }
  });

  // GET /api/dashboard/product-categories
  app.get('/api/dashboard/product-categories', auth, async (_req: Request, res: Response) => {
    try {
      const categories = await db.listProductCategories();
      res.json({ categories });
    } catch (e: unknown) {
      console.error('GET /api/dashboard/product-categories', e);
      res.status(500).json({ error: 'Failed to list categories' });
    }
  });

  // GET /api/dashboard/products – read from DB (if empty and Clover configured, run sync once then return)
  app.get('/api/dashboard/products', auth, async (req: Request, res: Response) => {
    try {
      const limit = Math.min(parseInt(req.query.limit as string) || 100, 1000);
      const offset = parseInt(req.query.offset as string) || 0;
      let dbProducts = await db.listProducts(limit, offset);
      if (offset === 0 && dbProducts.length === 0 && clover.isCloverConfigured()) {
        await runCloverSync();
        dbProducts = await db.listProducts(limit, offset);
      }
      res.json({
        items: dbProducts.map((p) => ({ id: p.clover_id ?? String(p.id), dbId: p.id, name: p.name, price: p.price, category: p.category, image: p.image, description: p.description, clover_id: p.clover_id })),
      });
    } catch (e: unknown) {
      console.error('GET /api/dashboard/products', e);
      res.status(500).json({ error: 'Failed to list products' });
    }
  });

  // POST /api/dashboard/products – create in DB, then Clover if configured
  app.post('/api/dashboard/products', auth, async (req: Request, res: Response) => {
    try {
      const { name, price, category, image, description } = req.body;
      if (!name || price == null) {
        return res.status(400).json({ error: 'name and price are required' });
      }
      const priceCents = Math.round(Number(price));
      let cloverId: string | undefined;
      if (clover.isCloverConfigured()) {
        try {
          const created = await clover.createItem({ name, price: priceCents });
          cloverId = created?.id ? String(created.id) : undefined;
        } catch (cloverErr) {
          console.error('Clover create failed (saving to DB only):', cloverErr);
        }
      }
      const product = await db.createProduct({
        name: String(name),
        price: priceCents,
        category: category ? String(category) : undefined,
        image: image ? String(image) : undefined,
        description: description ? String(description) : undefined,
        clover_id: cloverId,
      });
      res.status(201).json(product);
    } catch (e: unknown) {
      console.error('POST /api/dashboard/products', e);
      res.status(500).json({ error: 'Failed to create product' });
    }
  });

  // PATCH /api/dashboard/products/:id – update in DB, then Clover if has clover_id
  app.patch('/api/dashboard/products/:id', auth, async (req: Request, res: Response) => {
    try {
      const id = parseInt(req.params.id, 10);
      const { name, price, category, image, description } = req.body;
      const existing = await db.getProductById(id);
      if (!existing) return res.status(404).json({ error: 'Product not found' });
      const updates: { name?: string; price?: number; category?: string; image?: string; description?: string } = {};
      if (name !== undefined) updates.name = String(name);
      if (price !== undefined) updates.price = Math.round(Number(price));
      if (category !== undefined) updates.category = String(category);
      if (image !== undefined) updates.image = String(image);
      if (description !== undefined) updates.description = String(description);
      const product = await db.updateProduct(id, updates);
      if (existing.clover_id && clover.isCloverConfigured()) {
        try {
          await clover.updateItem(existing.clover_id, { name: updates.name ?? existing.name, price: updates.price ?? existing.price });
        } catch (cloverErr) {
          console.error('Clover update failed:', cloverErr);
        }
      }
      res.json(product);
    } catch (e: unknown) {
      console.error('PATCH /api/dashboard/products/:id', e);
      res.status(500).json({ error: 'Failed to update product' });
    }
  });

  // DELETE /api/dashboard/products/:id – delete from DB, then Clover if has clover_id
  app.delete('/api/dashboard/products/:id', auth, async (req: Request, res: Response) => {
    try {
      const id = parseInt(req.params.id, 10);
      const existing = await db.getProductById(id);
      if (!existing) return res.status(404).json({ error: 'Product not found' });
      if (existing.clover_id && clover.isCloverConfigured()) {
        try {
          await clover.deleteItem(existing.clover_id);
        } catch (cloverErr) {
          console.error('Clover delete failed:', cloverErr);
        }
      }
      await db.deleteProduct(id);
      res.status(204).send();
    } catch (e: unknown) {
      console.error('DELETE /api/dashboard/products/:id', e);
      res.status(500).json({ error: 'Failed to delete product' });
    }
  });

  // POST /api/dashboard/clover/sync – manual Clover → DB sync (auth required)
  app.post('/api/dashboard/clover/sync', auth, async (req: Request, res: Response) => {
    try {
      const result = await runCloverSync();
      if (result.error) return res.status(500).json({ success: false, error: result.error, synced: result.synced });
      res.json({ success: true, synced: result.synced });
    } catch (e: unknown) {
      console.error('POST /api/dashboard/clover/sync', e);
      res.status(500).json({ success: false, error: 'Sync failed' });
    }
  });

  // GET /api/dashboard/clover/items – read from DB (if empty and Clover configured, run sync once then return)
  app.get('/api/dashboard/clover/items', auth, async (req: Request, res: Response) => {
    try {
      const limit = Math.min(parseInt(req.query.limit as string) || 100, 1000);
      const offset = parseInt(req.query.offset as string) || 0;
      let dbProducts = await db.listProducts(limit, offset);
      if (offset === 0 && dbProducts.length === 0 && clover.isCloverConfigured()) {
        await runCloverSync();
        dbProducts = await db.listProducts(limit, offset);
      }
      res.json({
        items: dbProducts.map((p) => ({ id: p.clover_id ?? String(p.id), name: p.name, price: p.price, category: p.category, image: p.image, description: p.description, clover_id: p.clover_id })),
      });
    } catch (e: unknown) {
      console.error('GET /api/dashboard/clover/items', e);
      res.status(500).json({ error: 'Failed to list items' });
    }
  });

  app.get('/api/dashboard/clover/items/:id', auth, async (req: Request, res: Response) => {
    try {
      if (!clover.isCloverConfigured()) return res.status(503).json({ error: 'Clover not configured' });
      const item = await clover.getItem(req.params.id);
      if (!item) return res.status(404).json({ error: 'Item not found' });
      res.json(item);
    } catch (e: unknown) {
      console.error('GET /api/dashboard/clover/items/:id', e);
      res.status(500).json({ error: 'Failed to get item' });
    }
  });

  app.post('/api/dashboard/clover/items', auth, async (req: Request, res: Response) => {
    try {
      const { name, price, category, image, description } = req.body;
      if (!name || price == null) return res.status(400).json({ error: 'name and price required' });
      const priceCents = Math.round(Number(price));
      let cloverId: string | undefined;
      if (clover.isCloverConfigured()) {
        try {
          const created = await clover.createItem({ name, price: priceCents });
          cloverId = created?.id ? String(created.id) : undefined;
        } catch (cloverErr) {
          console.error('Clover create failed (saving to DB only):', cloverErr);
        }
      }
      const product = await db.createProduct({
        name: String(name),
        price: priceCents,
        category: category ? String(category) : undefined,
        image: image ? String(image) : undefined,
        description: description ? String(description) : undefined,
        clover_id: cloverId,
      });
      res.status(201).json(product);
    } catch (e: unknown) {
      console.error('POST /api/dashboard/clover/items', e);
      res.status(500).json({ error: 'Failed to create item' });
    }
  });

  app.patch('/api/dashboard/clover/items/:id', auth, async (req: Request, res: Response) => {
    try {
      const idParam = req.params.id;
      const dbId = parseInt(idParam, 10);
      let dbProduct = await db.getProductByCloverId(idParam);
      if (!dbProduct && !Number.isNaN(dbId)) dbProduct = await db.getProductById(dbId);
      if (dbProduct) {
        const { name, price, category, image, description } = req.body;
        const updates: { name?: string; price?: number; category?: string; image?: string; description?: string } = {};
        if (name !== undefined) updates.name = String(name);
        if (price !== undefined) updates.price = Math.round(Number(price));
        if (category !== undefined) updates.category = String(category);
        if (image !== undefined) updates.image = String(image);
        if (description !== undefined) updates.description = String(description);
        const updated = await db.updateProduct(dbProduct.id, updates);
        if (dbProduct.clover_id && clover.isCloverConfigured()) {
          await clover.updateItem(dbProduct.clover_id, { name: updates.name ?? dbProduct.name, price: updates.price ?? dbProduct.price });
        }
        return res.json(updated);
      }
      if (!clover.isCloverConfigured()) return res.status(503).json({ error: 'Clover not configured' });
      const updated = await clover.updateItem(idParam, req.body);
      res.json(updated);
    } catch (e: unknown) {
      console.error('PATCH /api/dashboard/clover/items/:id', e);
      const message = e && typeof e === 'object' && e !== null && 'response' in e
        ? (e as { response?: { data?: unknown; status?: number } }).response?.data
        : e instanceof Error ? e.message : 'Failed to update item';
      res.status(500).json({ error: 'Failed to update item', details: message });
    }
  });

  app.delete('/api/dashboard/clover/items/:id', auth, async (req: Request, res: Response) => {
    try {
      const idParam = req.params.id;
      const dbId = parseInt(idParam, 10);
      let dbProduct = await db.getProductByCloverId(idParam);
      if (!dbProduct && !Number.isNaN(dbId)) dbProduct = await db.getProductById(dbId);
      if (dbProduct) {
        await db.deleteProduct(dbProduct.id);
        if (dbProduct.clover_id && clover.isCloverConfigured()) await clover.deleteItem(dbProduct.clover_id);
        return res.status(204).send();
      }
      if (!clover.isCloverConfigured()) return res.status(503).json({ error: 'Clover not configured' });
      await clover.deleteItem(idParam);
      res.status(204).send();
    } catch (e: unknown) {
      console.error('DELETE /api/dashboard/clover/items/:id', e);
      res.status(500).json({ error: 'Failed to delete item' });
    }
  });

  // GET /api/dashboard/bookings – orders with booking
  app.get('/api/dashboard/bookings', auth, async (_req: Request, res: Response) => {
    try {
      const orders = await db.getOrdersWithBooking();
      res.json({ orders });
    } catch (e: unknown) {
      console.error('GET /api/dashboard/bookings', e);
      res.status(500).json({ error: 'Failed to list bookings' });
    }
  });

  // POST /api/dashboard/booking-blocks
  app.post('/api/dashboard/booking-blocks', auth, async (req: Request, res: Response) => {
    try {
      const { date, time_slot } = req.body;
      if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
        return res.status(400).json({ error: 'date (YYYY-MM-DD) is required' });
      }
      const block = await db.insertBookingBlock(date, time_slot ?? null);
      res.status(201).json(block);
    } catch (e: unknown) {
      console.error('POST /api/dashboard/booking-blocks', e);
      res.status(500).json({ error: 'Failed to create block' });
    }
  });

  // DELETE /api/dashboard/booking-blocks?date=YYYY-MM-DD&time_slot=...
  app.delete('/api/dashboard/booking-blocks', auth, async (req: Request, res: Response) => {
    try {
      const date = req.query.date as string;
      const timeSlot = req.query.time_slot as string | undefined;
      if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
        return res.status(400).json({ error: 'Query date=YYYY-MM-DD is required' });
      }
      const deleted = await db.deleteBookingBlock(date, timeSlot === '' ? undefined : timeSlot);
      res.json({ deleted });
    } catch (e: unknown) {
      console.error('DELETE /api/dashboard/booking-blocks', e);
      res.status(500).json({ error: 'Failed to delete block' });
    }
  });
}
