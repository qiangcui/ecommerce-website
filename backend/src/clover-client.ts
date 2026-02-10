import axios, { AxiosInstance } from 'axios';

const BASE_URL = process.env.CLOVER_BASE_URL || 'https://api.clover.com';
const MERCHANT_ID = process.env.CLOVER_MERCHANT_ID || '';
const API_TOKEN = process.env.CLOVER_API_TOKEN || '';

function getClient(): AxiosInstance {
  return axios.create({
    baseURL: `${BASE_URL.replace(/\/$/, '')}/v3/merchants/${MERCHANT_ID}`,
    headers: {
      Authorization: `Bearer ${API_TOKEN}`,
      'Content-Type': 'application/json',
    },
  });
}

export interface CloverItem {
  id?: string;
  name?: string;
  price?: number;
  hidden?: boolean;
  [key: string]: unknown;
}

export interface CloverCategory {
  id?: string;
  name?: string;
  sortOrder?: number;
  [key: string]: unknown;
}

export function isCloverConfigured(): boolean {
  return !!(API_TOKEN && MERCHANT_ID && BASE_URL);
}

/** Clover item with resolved category name (from expand=categories). */
export interface CloverItemWithCategory extends CloverItem {
  category?: string;
}

export async function getItems(limit?: number, offset?: number): Promise<{ elements: CloverItemWithCategory[] }> {
  const client = getClient();
  const params: Record<string, number | string> = { expand: 'categories' };
  if (limit != null) params.limit = limit;
  if (offset != null) params.offset = offset;
  const res = await client.get<{ elements?: CloverItem[] }>('/items', { params });
  const raw = res.data?.elements ?? [];
  const elements: CloverItemWithCategory[] = raw.map((item: CloverItem & { categories?: { elements?: Array<{ name?: string }> } }) => {
    const categoryName =
      item.categories?.elements?.[0]?.name != null && item.categories.elements[0].name !== ''
        ? item.categories.elements[0].name
        : 'Uncategorized';
    return { ...item, category: categoryName };
  });
  return { elements };
}

export async function getCategories(): Promise<{ elements: CloverCategory[] }> {
  const client = getClient();
  const res = await client.get<{ elements?: CloverCategory[] }>('/categories');
  return { elements: res.data?.elements ?? [] };
}

export async function getItem(id: string): Promise<CloverItemWithCategory | null> {
  const client = getClient();
  try {
    const res = await client.get<CloverItem & { categories?: { elements?: Array<{ name?: string }> } }>(`/items/${id}`, {
      params: { expand: 'categories' },
    });
    const item = res.data;
    if (!item) return null;
    const categoryName =
      item.categories?.elements?.[0]?.name != null && item.categories.elements[0].name !== ''
        ? item.categories.elements[0].name
        : 'Uncategorized';
    return { ...item, category: categoryName } as CloverItemWithCategory;
  } catch (e: unknown) {
    if (axios.isAxiosError(e) && e.response?.status === 404) return null;
    throw e;
  }
}

export async function createItem(body: Record<string, unknown>): Promise<CloverItem> {
  const client = getClient();
  const res = await client.post<CloverItem>('/items', body);
  return res.data as CloverItem;
}

export async function updateItem(id: string, body: Record<string, unknown>): Promise<CloverItem> {
  const client = getClient();
  // Clover expects POST (not PATCH) to update an existing item, and only accepts certain fields.
  // Send only name, price (cents), and other known-safe fields to avoid 400 from extra keys.
  const payload: Record<string, unknown> = {};
  if (body.name !== undefined) payload.name = body.name;
  if (body.price !== undefined) payload.price = Number(body.price);
  if (body.hidden !== undefined) payload.hidden = body.hidden;
  if (body.colorCode !== undefined) payload.colorCode = body.colorCode;
  const res = await client.post<CloverItem>(`/items/${id}`, Object.keys(payload).length > 0 ? payload : body);
  return res.data as CloverItem;
}

export async function deleteItem(id: string): Promise<void> {
  const client = getClient();
  await client.delete(`/items/${id}`);
}

/** Create order in Clover (atomic). Body shape per Clover orders API. */
export async function createAtomicOrder(body: Record<string, unknown>): Promise<unknown> {
  const client = getClient();
  const res = await client.post('/orders', body);
  return res.data;
}
