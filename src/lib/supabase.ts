import { createClient, type SupabaseClient } from '@supabase/supabase-js';

// Reverse Bubble injects VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY into the
// preview. When they're absent (e.g. RB Cloud demo not connected yet), the app
// still boots — `supabase` is null and the UI shows a "connect a backend" state.
// Only the ANON key belongs here; never put a service-role key in client code.
const url = import.meta.env.VITE_SUPABASE_URL;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const isSupabaseConfigured = Boolean(url && anonKey);

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(url as string, anonKey as string)
  : null;
