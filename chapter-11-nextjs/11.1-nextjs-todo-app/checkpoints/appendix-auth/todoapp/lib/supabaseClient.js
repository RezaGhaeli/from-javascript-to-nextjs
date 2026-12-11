import { createClient } from '@supabase/supabase-js';

// One Supabase client for the whole app. Both values come from .env.local.
export const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
);
