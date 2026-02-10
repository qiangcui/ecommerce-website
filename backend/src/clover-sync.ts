/**
 * Clover → DB sync (scheduled or manual).
 * Fetches items from Clover (with categories) and upserts into products table.
 */
import * as clover from './clover-client';
import * as db from './db';

const BATCH_SIZE = 500;

export interface SyncResult {
  synced: number;
  error?: string;
}

export async function runCloverSync(): Promise<SyncResult> {
  if (!clover.isCloverConfigured()) {
    return { synced: 0, error: 'Clover not configured' };
  }
  let synced = 0;
  let offset = 0;
  try {
    for (;;) {
      const { elements } = await clover.getItems(BATCH_SIZE, offset);
      if (!elements?.length) break;
      for (const e of elements) {
        if (e.id && !(e as { hidden?: boolean }).hidden) {
          await db.upsertProductFromClover({
            clover_id: e.id,
            name: String((e as { name?: string }).name ?? ''),
            price: Number((e as { price?: number }).price ?? 0),
            category: (e as { category?: string }).category ?? 'Uncategorized',
          });
          synced++;
        }
      }
      if (elements.length < BATCH_SIZE) break;
      offset += BATCH_SIZE;
    }
    return { synced };
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err);
    console.error('Clover sync error:', err);
    return { synced, error: message };
  }
}
