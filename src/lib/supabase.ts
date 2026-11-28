import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const rawUrl = (import.meta.env.VITE_SUPABASE_URL as string | undefined)?.trim();
const rawKey = (import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined)?.trim();

function isValidHttpUrl(value: string | undefined): value is string {
  if (!value) return false;
  try {
    const parsed = new URL(value);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

function initSupabase(): SupabaseClient | null {
  if (!isValidHttpUrl(rawUrl) || !rawKey) {
    return null;
  }
  try {
    return createClient(rawUrl, rawKey);
  } catch (err) {
    console.warn('Invalid Supabase configuration, falling back to demo mode:', err);
    return null;
  }
}

export const supabase = initSupabase();

/** true when valid Supabase credentials are configured. Otherwise the site runs in local demo mode. */
export const hasSupabase = Boolean(supabase);

export const MEDIA_BUCKET = 'media';
