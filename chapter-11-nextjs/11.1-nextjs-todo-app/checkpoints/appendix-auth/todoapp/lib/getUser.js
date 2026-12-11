import { supabase } from './supabaseClient';

// Server side: read "Authorization: Bearer <token>" and ask Supabase whose token it is.
// Returns the user, or null if there is no token or it is not valid.
export default async function getUser(request) {
  const header = request.headers.get('authorization') || '';
  const token = header.replace('Bearer ', '');
  if (!token) {
    return null;
  }

  const { data, error } = await supabase.auth.getUser(token);
  if (error) {
    return null;
  }
  return data.user;
}
