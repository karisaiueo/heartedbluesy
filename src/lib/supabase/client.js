'use client';

import { createBrowserClient } from '@supabase/ssr';
import { getSupabaseConfig } from './config';

let browserClient;

/**
 * One browser client per tab. @supabase/ssr keeps the auth session in
 * cookies, so the same user is visible to server components and actions.
 */
export function createClient() {
  if (!browserClient) {
    const { url, anonKey } = getSupabaseConfig();
    browserClient = createBrowserClient(url, anonKey);
  }

  return browserClient;
}
