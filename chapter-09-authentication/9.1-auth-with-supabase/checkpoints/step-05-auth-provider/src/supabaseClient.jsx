// The ONE place where the app connects to Supabase.
// Every other file imports { supabase } from here.
import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY

if (!url || !key) {
  throw new Error('Missing Supabase settings: check your .env file, then restart npm run dev.')
}

export const supabase = createClient(url, key)
