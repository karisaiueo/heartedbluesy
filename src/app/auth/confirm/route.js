import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

const DEFAULT_NEXT = '/admin/reset-password';

/**
 * Only allow internal admin redirects, never an absolute/external URL.
 */
function sanitizeNext(value) {
  if (typeof value !== 'string') return DEFAULT_NEXT;
  if (!value.startsWith('/') || value.startsWith('//')) return DEFAULT_NEXT;
  if (!value.startsWith('/admin/')) return DEFAULT_NEXT;
  return value;
}

/**
 * Handles the link from the Supabase password-recovery email.
 *
 * - PKCE flow (default): the link redirects here with `?code=...`.
 * - Token-hash flow (custom email template): `?token_hash=...&type=recovery`.
 *
 * On success the temporary recovery session is stored in cookies and the
 * visitor is sent to the "choose a new password" screen.
 */
export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const code = searchParams.get('code');
  const tokenHash = searchParams.get('token_hash');
  const type = searchParams.get('type');
  const next = sanitizeNext(searchParams.get('next'));

  const supabase = await createClient();
  let verified = false;

  if (searchParams.get('error')) {
    verified = false;
  } else if (code) {
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    verified = !error;
  } else if (tokenHash && type) {
    const { error } = await supabase.auth.verifyOtp({
      type,
      token_hash: tokenHash,
    });
    verified = !error;
  }

  // Redirect with a relative Location so the browser stays on the same host
  // the link was opened on. The recovery session cookies were just written for
  // this host; sending the visitor to a different origin (e.g. the canonical
  // `www` host) would drop the session and show "link invalid".
  const target = new URL(verified ? next : '/admin/login', 'http://internal');

  if (!verified) {
    target.searchParams.set('error', 'recovery-link-invalid');
  }

  return new NextResponse(null, {
    status: 307,
    headers: { Location: `${target.pathname}${target.search}` },
  });
}
