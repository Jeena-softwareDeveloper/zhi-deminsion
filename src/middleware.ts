import { NextRequest, NextResponse } from 'next/server';
import { SESSION_COOKIE, verifySessionToken } from '@/lib/auth';

function isPublicApi(pathname: string, method: string): boolean {
  if (pathname.startsWith('/api/auth/')) return true;

  const isRead = method === 'GET' || method === 'HEAD';
  if (isRead && (pathname.startsWith('/api/products') || pathname.startsWith('/api/categories'))) {
    return true;
  }

  // Customer enquiry / quote request forms on the public site
  if (method === 'POST' && pathname === '/api/enquiries') return true;

  return false;
}

export async function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const session = await verifySessionToken(request.cookies.get(SESSION_COOKIE)?.value);

  if (pathname.startsWith('/api/')) {
    if (session || isPublicApi(pathname, request.method)) return NextResponse.next();
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }

  if (pathname === '/admin/login') {
    if (session) return NextResponse.redirect(new URL('/admin', request.url));
    return NextResponse.next();
  }

  if (!session) {
    const loginUrl = new URL('/admin/login', request.url);
    loginUrl.searchParams.set('next', pathname + search);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*', '/api/:path*'],
};
