import { NextResponse } from 'next/server';
import { updateSession } from '@/lib/supabase/proxy';

function redirectWithCookies(request, response, pathname, searchParams) {
  const url = request.nextUrl.clone();
  url.pathname = pathname;
  url.search = '';

  for (const [key, value] of Object.entries(searchParams ?? {})) {
    if (value) url.searchParams.set(key, value);
  }

  const redirectResponse = NextResponse.redirect(url);
  response.cookies.getAll().forEach(({ name, value, ...options }) => {
    redirectResponse.cookies.set(name, value, options);
  });

  return redirectResponse;
}

export async function proxy(request) {
  const { pathname } = request.nextUrl;
  const { response, user } = await updateSession(request);
  const isPublicAdminPage =
    pathname === '/admin/login' || pathname === '/admin/forgot-password';

  if (!user && !isPublicAdminPage) {
    return redirectWithCookies(request, response, '/admin/login', {
      next: pathname,
    });
  }

  return response;
}

export const config = {
  matcher: ['/admin/:path*'],
};
