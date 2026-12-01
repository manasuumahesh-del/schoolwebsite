export const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
export const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";

/** True when real Supabase keys are present. Otherwise the site runs in demo mode. */
export const isSupabaseConfigured =
  /^https:\/\/.+/.test(SUPABASE_URL) && !SUPABASE_URL.includes("placeholder") && SUPABASE_ANON_KEY.length > 20;
