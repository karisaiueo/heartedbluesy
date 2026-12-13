import { headers } from 'next/headers';

/**
 * Absolute origin used for auth redirect links (password recovery, etc.).
 *
 * `NEXT_PUBLIC_SITE_URL` wins so production deployments use their canonical
 * domain. Otherwise we fall back to the request headers, which keeps local
 * development and preview deployments working without extra configuration.
 */
export async function getSiteOrigin() {
  const configured = (process.env.NEXT_PUBLIC_SITE_URL ?? '')
    .trim()
    .replace(/\/+$/, '');

  if (configured) return configured;

  const headerList = await headers();
  const origin = headerList.get('origin');

  if (origin) return origin.replace(/\/+$/, '');

  const host = headerList.get('x-forwarded-host') ?? headerList.get('host');

  if (!host) return 'http://localhost:3000';

  const protocol =
    headerList.get('x-forwarded-proto') ??
    (host.startsWith('localhost') || host.startsWith('127.0.0.1') ? 'http' : 'https');

  return `${protocol}://${host}`;
}
