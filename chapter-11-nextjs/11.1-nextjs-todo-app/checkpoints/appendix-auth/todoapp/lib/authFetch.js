import { supabase } from './supabaseClient';

// Same as fetch(), but also sends the logged-in user's access token,
// so the Route Handler can find out who is asking.
export default async function authFetch(url, options = {}) {
  const { data } = await supabase.auth.getSession();
  const token = data.session?.access_token;

  return fetch(url, {
    ...options,
    headers: { ...options.headers, Authorization: `Bearer ${token}` },
  });
}
