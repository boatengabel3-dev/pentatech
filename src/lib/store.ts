import { hasSupabase, supabase, MEDIA_BUCKET } from './supabase';
import { buildSeed } from './seed';
import type { Data, Item, MediaFile, Submission } from './types';

/**
 * One data layer, two backends:
 *  - Supabase (when VITE_SUPABASE_* are set): shared, real, secured by row level security.
 *  - Local demo mode (no env): everything lives in this browser's localStorage so the site and admin
 *    can be tried instantly. Changes made in demo mode are NOT visible to other visitors.
 */

const LS = {
  items: 'pt_items_v1',
  blocks: 'pt_blocks_v1',
  subs: 'pt_subs_v1',
  media: 'pt_media_v1',
  seedVersion: 'pt_seed_ver',
};

const SEED_VERSION = '8';

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
export const isUuid = (v: string) => UUID.test(v);

function readLS<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeLS(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    throw new Error('Browser storage is full. Delete some uploaded images, or connect Supabase for real storage.');
  }
}

const newId = () =>
  typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : 'id-' + Math.random().toString(16).slice(2) + Date.now().toString(16);

const fail = (error: { message: string } | null) => {
  if (error) throw new Error(error.message);
};

// ------------------------------------------------------------------ content

export interface Snapshot {
  items: Item[];
  blocks: Record<string, string>;
  /** true when the database/local store is empty and the built-in starter content is displayed */
  usingSeed: boolean;
  /** set when Supabase is configured but schema/permissions need setup */
  schemaError?: string | null;
}

function syncSeedMedia(stored: Item[]): Item[] {
  const seed = buildSeed();
  const byKey = new Map<string, Item>();
  for (const s of seed) {
    const title = String(s.data.title ?? s.data.label ?? s.data.name ?? '');
    if (title) byKey.set(`${s.collection}|${title}`, s);
  }

  const storedTeam = stored.filter((i) => i.collection === 'team');
  const hasOnlyPlaceholderTeam =
    storedTeam.length === 0 ||
    storedTeam.every((t) => !t.published && String(t.data.bio ?? '').startsWith('Replace this sample'));

  const base = hasOnlyPlaceholderTeam
    ? [
        ...stored.filter((i) => i.collection !== 'team'),
        ...seed.filter((s) => s.collection === 'team').map((s) => ({ ...s, id: newId() })),
      ]
    : stored;

  return base.map((item) => {
    const title = String(item.data.title ?? item.data.label ?? item.data.name ?? '');
    const match = byKey.get(`${item.collection}|${title}`);
    if (!match) return item;
    return {
      ...item,
      data: {
        ...item.data,
        image: item.data.image || match.data.image,
        logo: item.data.logo || match.data.logo,
        avatar: item.data.avatar || match.data.avatar,
        portfolio: item.data.portfolio || match.data.portfolio,
        fullBio: item.data.fullBio || match.data.fullBio,
        contributions:
          Array.isArray(item.data.contributions) && item.data.contributions.length > 0
            ? item.data.contributions
            : match.data.contributions,
        email: item.data.email || match.data.email,
        linkedin: item.data.linkedin || match.data.linkedin,
        github: item.data.github || match.data.github,
        imageFit: item.data.imageFit || match.data.imageFit,
        imageBg: item.data.imageBg || match.data.imageBg,
      },
    };
  });
}

export async function fetchAll(): Promise<Snapshot> {
  if (useRemote() && supabase) {
    try {
      const [itemsRes, blocksRes] = await Promise.all([
        supabase.from('items').select('*').order('position', { ascending: true }),
        supabase.from('blocks').select('*'),
      ]);
      if (itemsRes.error || blocksRes.error) {
        const msg = itemsRes.error?.message || blocksRes.error?.message || 'Supabase query failed.';
        console.warn('Supabase schema/permission fallback to starter content:', msg);
        return { items: buildSeed(), blocks: {}, usingSeed: true, schemaError: msg };
      }
      const items: Item[] = (itemsRes.data ?? []).map((r) => ({
        id: r.id as string,
        collection: r.collection as string,
        data: (r.data ?? {}) as Data,
        position: r.position as number,
        published: r.published as boolean,
      }));
      const blocks: Record<string, string> = {};
      (blocksRes.data ?? []).forEach((r) => {
        blocks[r.key as string] = r.value as string;
      });
      if (items.length === 0) return { items: buildSeed(), blocks, usingSeed: true, schemaError: null };
      return { items, blocks, usingSeed: false, schemaError: null };
    } catch (e) {
      const msg = e instanceof Error ? e.message : 'Unable to reach Supabase.';
      console.warn('Supabase connection fallback to starter content:', msg);
      return { items: buildSeed(), blocks: {}, usingSeed: true, schemaError: msg };
    }
  }

  const stored = readLS<Item[] | null>(LS.items, null);
  const blocks = readLS<Record<string, string>>(LS.blocks, {});
  const savedVer = readLS<string>(LS.seedVersion, '');

  if (!stored || stored.length === 0) {
    // demo mode: materialise the starter content once so it can be edited like real content
    const seeded = buildSeed().map((s) => ({ ...s, id: newId() }));
    try {
      writeLS(LS.items, seeded);
      writeLS(LS.seedVersion, SEED_VERSION);
    } catch {
      /* ignore: storage unavailable */
    }
    return { items: seeded, blocks, usingSeed: false };
  }

  if (savedVer !== SEED_VERSION) {
    const synced = syncSeedMedia(stored);
    try {
      writeLS(LS.items, synced);
      writeLS(LS.seedVersion, SEED_VERSION);
    } catch {
      /* ignore */
    }
    return { items: synced, blocks, usingSeed: false };
  }

  return { items: stored, blocks, usingSeed: false };
}

/** Create or update one item. Returns the saved item (with its real id). */
export async function saveItem(item: Item): Promise<Item> {
  if (useRemote() && supabase) {
    const row: Record<string, unknown> = {
      collection: item.collection,
      data: item.data,
      position: item.position,
      published: item.published,
      updated_at: new Date().toISOString(),
    };
    if (isUuid(item.id)) row.id = item.id;
    const { data, error } = await supabase.from('items').upsert(row).select().single();
    fail(error);
    return {
      id: data!.id as string,
      collection: data!.collection as string,
      data: (data!.data ?? {}) as Data,
      position: data!.position as number,
      published: data!.published as boolean,
    };
  }

  // local demo mode
  const snap = await fetchAll();
  const saved: Item = item.id ? item : { ...item, id: newId() };
  const exists = snap.items.some((it) => it.id === saved.id);
  const list = exists ? snap.items.map((it) => (it.id === saved.id ? saved : it)) : [...snap.items, saved];
  writeLS(LS.items, list);
  return saved;
}

export async function savePositions(items: Item[]): Promise<void> {
  if (useRemote() && supabase) {
    const rows = items
      .filter((i) => isUuid(i.id))
      .map((i) => ({
        id: i.id,
        collection: i.collection,
        data: i.data,
        position: i.position,
        published: i.published,
        updated_at: new Date().toISOString(),
      }));
    if (rows.length === 0) return;
    const { error } = await supabase.from('items').upsert(rows);
    fail(error);
    return;
  }
  const snap = await fetchAll();
  const byId = new Map(items.map((i) => [i.id, i]));
  const list = snap.items.map((it) => byId.get(it.id) ?? it);
  writeLS(LS.items, list);
}

export async function removeItem(id: string): Promise<void> {
  if (useRemote() && supabase) {
    if (!isUuid(id)) return;
    const { error } = await supabase.from('items').delete().eq('id', id);
    fail(error);
    return;
  }
  const snap = await fetchAll();
  writeLS(
    LS.items,
    snap.items.filter((i) => i.id !== id),
  );
}

export async function saveBlocks(entries: Record<string, string>): Promise<void> {
  if (useRemote() && supabase) {
    const rows = Object.entries(entries).map(([key, value]) => ({
      key,
      value,
      updated_at: new Date().toISOString(),
    }));
    if (rows.length === 0) return;
    const { error } = await supabase.from('blocks').upsert(rows);
    fail(error);
    return;
  }
  const current = readLS<Record<string, string>>(LS.blocks, {});
  writeLS(LS.blocks, { ...current, ...entries });
}

export async function resetBlock(key: string): Promise<void> {
  if (useRemote() && supabase) {
    const { error } = await supabase.from('blocks').delete().eq('key', key);
    fail(error);
    return;
  }
  const current = readLS<Record<string, string>>(LS.blocks, {});
  delete current[key];
  writeLS(LS.blocks, current);
}

/** Copies the built-in starter content into the database (only when it is empty). */
export async function importSeed(): Promise<number> {
  const seed = buildSeed();
  if (useRemote() && supabase) {
    const { count, error: cErr } = await supabase.from('items').select('id', { count: 'exact', head: true });
    fail(cErr);
    if ((count ?? 0) > 0) throw new Error('The database already has content, so nothing was imported.');
    const rows = seed.map((s) => ({
      collection: s.collection,
      data: s.data,
      position: s.position,
      published: s.published,
    }));
    const { error } = await supabase.from('items').insert(rows);
    fail(error);
    return rows.length;
  }
  writeLS(
    LS.items,
    seed.map((s) => ({ ...s, id: newId() })),
  );
  return seed.length;
}

/** Demo mode only: wipe local data back to starter content. */
export function resetLocal() {
  Object.values(LS).forEach((k) => localStorage.removeItem(k));
}

// ------------------------------------------------------------------ submissions (contact + applications)

export async function submit(kind: 'contact' | 'application', data: Data): Promise<void> {
  if (supabase && !isLocalAdminActive()) {
    const { error } = await supabase.from('submissions').insert({ kind, data, status: 'new' });
    fail(error);
    return;
  }
  const list = readLS<Submission[]>(LS.subs, []);
  list.unshift({ id: newId(), kind, data, status: 'new', created_at: new Date().toISOString() });
  writeLS(LS.subs, list);
}

export async function listSubmissions(): Promise<Submission[]> {
  if (useRemote() && supabase) {
    const { data, error } = await supabase.from('submissions').select('*').order('created_at', { ascending: false });
    fail(error);
    return (data ?? []) as Submission[];
  }
  return readLS<Submission[]>(LS.subs, []);
}

export async function setSubmissionStatus(id: string, status: string): Promise<void> {
  if (useRemote() && supabase) {
    const { error } = await supabase.from('submissions').update({ status }).eq('id', id);
    fail(error);
    return;
  }
  const list = readLS<Submission[]>(LS.subs, []).map((s) => (s.id === id ? { ...s, status } : s));
  writeLS(LS.subs, list);
}

export async function removeSubmission(id: string): Promise<void> {
  if (useRemote() && supabase) {
    const { error } = await supabase.from('submissions').delete().eq('id', id);
    fail(error);
    return;
  }
  writeLS(
    LS.subs,
    readLS<Submission[]>(LS.subs, []).filter((s) => s.id !== id),
  );
}

// ------------------------------------------------------------------ media / uploads

/** No stock photos are bundled. Pages without an uploaded image show generated artwork instead. */
export const BUILTIN_IMAGES: MediaFile[] = [];

const blobToDataUrl = (blob: Blob) =>
  new Promise<string>((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(r.result as string);
    r.onerror = () => reject(new Error('Could not read the image.'));
    r.readAsDataURL(blob);
  });

/** Downscale big photos and convert to WebP so pages stay fast. Small PNGs, SVGs and GIFs are kept as they are. */
async function prepareImage(file: File, maxSide: number): Promise<{ blob: Blob; ext: string }> {
  const keep = file.type === 'image/svg+xml' || file.type === 'image/gif' || (file.type === 'image/png' && file.size < 600_000);
  const extOf = () => (file.name.split('.').pop() || 'png').toLowerCase();
  if (keep) return { blob: file, ext: extOf() };
  try {
    const bitmap = await createImageBitmap(file);
    const scale = Math.min(1, maxSide / Math.max(bitmap.width, bitmap.height));
    const w = Math.max(1, Math.round(bitmap.width * scale));
    const h = Math.max(1, Math.round(bitmap.height * scale));
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('no canvas');
    ctx.drawImage(bitmap, 0, 0, w, h);
    const blob: Blob | null = await new Promise((res) => canvas.toBlob(res, 'image/webp', 0.84));
    if (!blob) throw new Error('no blob');
    return { blob, ext: 'webp' };
  } catch {
    return { blob: file, ext: extOf() };
  }
}

export async function uploadImage(file: File): Promise<MediaFile> {
  if (!file.type.startsWith('image/')) throw new Error('Please choose an image file (JPG, PNG, WebP, GIF or SVG).');
  if (file.size > 25 * 1024 * 1024) throw new Error('That file is over 25 MB. Please choose a smaller image.');
  const base = file.name.replace(/\.[^.]+$/, '').replace(/[^a-z0-9]+/gi, '-').replace(/^-+|-+$/g, '').toLowerCase() || 'image';

  if (useRemote() && supabase) {
    const { blob, ext } = await prepareImage(file, 2400);
    const path = `${Date.now()}-${base}.${ext}`;
    const { error } = await supabase.storage.from(MEDIA_BUCKET).upload(path, blob, {
      contentType: blob.type || undefined,
      cacheControl: '31536000',
      upsert: false,
    });
    fail(error);
    const { data } = supabase.storage.from(MEDIA_BUCKET).getPublicUrl(path);
    return { path, url: data.publicUrl, name: `${base}.${ext}`, size: blob.size, created_at: new Date().toISOString() };
  }

  const { blob, ext } = await prepareImage(file, 1600);
  const url = await blobToDataUrl(blob);
  const entry: MediaFile = {
    path: `local-${Date.now()}`,
    url,
    name: `${base}.${ext}`,
    size: blob.size,
    created_at: new Date().toISOString(),
  };
  const list = readLS<MediaFile[]>(LS.media, []);
  list.unshift(entry);
  writeLS(LS.media, list);
  return entry;
}

export async function listMedia(): Promise<MediaFile[]> {
  if (useRemote() && supabase) {
    const { data, error } = await supabase.storage
      .from(MEDIA_BUCKET)
      .list('', { limit: 500, sortBy: { column: 'created_at', order: 'desc' } });
    fail(error);
    return (data ?? [])
      .filter((f) => f.name && !f.name.startsWith('.'))
      .map((f) => ({
        path: f.name,
        name: f.name,
        url: supabase!.storage.from(MEDIA_BUCKET).getPublicUrl(f.name).data.publicUrl,
        size: (f.metadata as { size?: number } | null)?.size,
        created_at: f.created_at ?? undefined,
      }));
  }
  return readLS<MediaFile[]>(LS.media, []);
}

export async function removeMedia(path: string): Promise<void> {
  if (useRemote() && supabase) {
    const { error } = await supabase.storage.from(MEDIA_BUCKET).remove([path]);
    fail(error);
    return;
  }
  writeLS(
    LS.media,
    readLS<MediaFile[]>(LS.media, []).filter((m) => m.path !== path),
  );
}

// ------------------------------------------------------------------ auth

const DEMO_FLAG = 'pt_demo_admin';
const LOCAL_SIGNOUT_FLAG = 'pt_local_signed_out';
const DEMO_PASS = (import.meta.env.VITE_DEMO_ADMIN_PASSCODE as string | undefined) || 'admin';

export function isLocalHost(): boolean {
  if (typeof window === 'undefined') return false;
  return /^(localhost|127\.0\.0\.1|\[::1\])$/i.test(window.location.hostname);
}

function isLocalAdminActive(): boolean {
  if (!isLocalHost()) return false;
  try {
    if (sessionStorage.getItem(DEMO_FLAG) === '1') return true;
    return sessionStorage.getItem(LOCAL_SIGNOUT_FLAG) !== '1';
  } catch {
    return true;
  }
}

function useRemote(): boolean {
  return Boolean(supabase) && !isLocalAdminActive();
}

export interface AdminSession {
  email: string;
  isDemo?: boolean;
}

export async function getSession(): Promise<AdminSession | null> {
  if (!isLocalHost()) return null;
  if (isLocalAdminActive()) {
    return { email: 'localhost@admin', isDemo: true };
  }
  if (supabase) {
    try {
      const { data } = await supabase.auth.getSession();
      const email = data.session?.user?.email;
      if (!email) return null;
      const { data: ok, error } = await supabase.rpc('is_admin');
      if (error || !ok) return null;
      return { email, isDemo: false };
    } catch {
      return null;
    }
  }
  return null;
}

/** Returns an error message, or null on success. */
export async function signIn(email: string, password: string): Promise<string | null> {
  if (!isLocalHost()) return 'Unauthorized: Admin access is restricted to localhost.';
  if (supabase) {
    const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
    if (error) return error.message;
    const { data: ok, error: rpcErr } = await supabase.rpc('is_admin');
    if (rpcErr) {
      await supabase.auth.signOut();
      return `Supabase schema is not ready (${rpcErr.message}). Run supabase/schema.sql in your Supabase SQL Editor first.`;
    }
    if (!ok) {
      await supabase.auth.signOut();
      return `Account "${email.trim()}" is not registered in public.admins. Run: insert into public.admins (email) values ('${email.trim()}') on conflict do nothing;`;
    }
    try {
      sessionStorage.removeItem(DEMO_FLAG);
      sessionStorage.setItem(LOCAL_SIGNOUT_FLAG, '1');
    } catch {
      // ignore
    }
    return null;
  }
  return signInDemo(password);
}

export async function signInDemo(passcode: string): Promise<string | null> {
  if (!isLocalHost()) return 'Unauthorized: Admin access is restricted to localhost.';
  if (passcode === DEMO_PASS) {
    try {
      sessionStorage.setItem(DEMO_FLAG, '1');
      sessionStorage.removeItem(LOCAL_SIGNOUT_FLAG);
    } catch {
      return 'Browser session storage is disabled.';
    }
    return null;
  }
  return 'Wrong passcode.';
}

export async function enterLocalAdmin(): Promise<string | null> {
  if (!isLocalHost()) return 'Local one-click unlock is only available on localhost.';
  try {
    sessionStorage.setItem(DEMO_FLAG, '1');
    sessionStorage.removeItem(LOCAL_SIGNOUT_FLAG);
  } catch {
    return 'Browser session storage is disabled.';
  }
  return null;
}

export async function signOut(): Promise<void> {
  if (supabase) await supabase.auth.signOut();
  try {
    sessionStorage.removeItem(DEMO_FLAG);
    if (isLocalHost()) {
      sessionStorage.setItem(LOCAL_SIGNOUT_FLAG, '1');
    }
  } catch {
    // ignore
  }
}

export { hasSupabase };
