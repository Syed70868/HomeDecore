import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { verifyToken } from '@/lib/auth';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Only protect /admin-agay routes
  if (pathname.startsWith('/admin-agay')) {
    const token = request.cookies.get('auth-token')?.value;

    if (!token) {
      return NextResponse.redirect(new URL('/admin-agay/login', request.url));
    }

    const payload = verifyToken(token);
    if (!payload) {
      // Token is invalid or expired
      const response = NextResponse.redirect(
        new URL('/admin-agay/login', request.url),
      );
      response.cookies.delete('auth-token');
      return response;
    }

    const isAdmin = ['superadmin', 'admin', 'manager'].includes(payload.role);
    if (!isAdmin) {
      return NextResponse.redirect(new URL('/admin-agay/login', request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin-agay/:path*'],
};
