import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';

/**
 * Returns the current session and whether it belongs to an admin.
 * Never redirects — use requireAdmin() when the page must be protected.
 */
export async function getAdminSession() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { supabase, user: null, isAdmin: false };
  }

  const { data: isAdmin, error } = await supabase.rpc('is_admin');

  if (error) {
    return { supabase, user, isAdmin: false, error };
  }

  return { supabase, user, isAdmin: Boolean(isAdmin) };
}

/**
 * Page/action guard. Redirects to the login screen when the visitor is not an
 * authenticated admin. Always verify again inside Server Actions; the proxy
 * alone is not a security boundary.
 */
export async function requireAdmin() {
  const session = await getAdminSession();

  if (!session.user) {
    redirect('/admin/login');
  }

  if (!session.isAdmin) {
    redirect('/admin/login?error=not-admin');
  }

  return session;
}
