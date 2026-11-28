import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { fetchAll } from '../lib/store';
import { BLOCK_DEFAULTS } from '../lib/blocks';
import type { Data, Item } from '../lib/types';

interface ContentCtx {
  loading: boolean;
  error: string | null;
  schemaError: string | null;
  usingSeed: boolean;
  /** all items including unpublished ones (admin) */
  all: Item[];
  /** published items of a collection, in order */
  items: (collection: string) => Item[];
  /** items as plain data objects with their id */
  list: (collection: string) => (Data & { id: string })[];
  /** copy block: edited value or built-in default */
  block: (key: string) => string;
  rawBlocks: Record<string, string>;
  refresh: () => Promise<void>;
}

const Ctx = createContext<ContentCtx | null>(null);

export function ContentProvider({ children }: { children: ReactNode }) {
  const [all, setAll] = useState<Item[]>([]);
  const [rawBlocks, setRawBlocks] = useState<Record<string, string>>({});
  const [usingSeed, setUsingSeed] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [schemaError, setSchemaError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    try {
      const snap = await fetchAll();
      setAll(snap.items);
      setRawBlocks(snap.blocks);
      setUsingSeed(snap.usingSeed);
      setSchemaError(snap.schemaError ?? null);
      setError(null);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not load content.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const value = useMemo<ContentCtx>(() => {
    const items = (collection: string) =>
      all.filter((i) => i.collection === collection && i.published).sort((a, b) => a.position - b.position);
    return {
      loading,
      error,
      schemaError,
      usingSeed,
      all,
      items,
      list: (collection) => items(collection).map((i) => ({ ...i.data, id: i.id })),
      block: (key) => {
        const v = rawBlocks[key];
        return v !== undefined && v !== '' ? v : BLOCK_DEFAULTS[key] ?? '';
      },
      rawBlocks,
      refresh,
    };
  }, [all, rawBlocks, loading, error, schemaError, usingSeed, refresh]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useContent() {
  const c = useContext(Ctx);
  if (!c) throw new Error('useContent must be used inside ContentProvider');
  return c;
}
