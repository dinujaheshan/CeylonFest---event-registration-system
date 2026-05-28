import { NextResponse } from 'next/server';
import { verifyToken } from '@/lib/auth';

export async function proxy(request) {
  const { pathname } = request.nextUrl;

  const protectedPaths = [
    '/admin/dashboard',
    '/admin/registrations',
    '/admin/contacts',
    '/admin/events',
  ];

  const isProtected = protectedPaths.some((path) => pathname.startsWith(path));

  if (isProtected) {
    const token = request.cookies.get('admin-token')?.value;
    if (!token) {
      return NextResponse.redirect(new URL('/admin', request.url));
    }
    const payload = await verifyToken(token);
    if (!payload) {
      return NextResponse.redirect(new URL('/admin', request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*'],
};
