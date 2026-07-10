import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { verifyToken } from './lib/auth'

export async function middleware(request: NextRequest) {
  const path = request.nextUrl.pathname

  // Protect /admin routes
  if (path.startsWith('/admin') && path !== '/admin/login') {
    const token = request.cookies.get('staff_token')?.value

    if (!token) {
      return NextResponse.redirect(new URL('/admin/login', request.url))
    }

    const payload = await verifyToken(token)
    if (!payload || payload.role !== 'ADMIN') {
      return NextResponse.redirect(new URL('/admin/login', request.url))
    }
  }

  // Protect /kurye routes
  if (path.startsWith('/kurye') && path !== '/admin/login') {
    const token = request.cookies.get('staff_token')?.value

    if (!token) {
      return NextResponse.redirect(new URL('/admin/login', request.url))
    }

    const payload = await verifyToken(token)
    if (!payload || payload.role !== 'COURIER') {
      // If admin tries to access kurye, let them or redirect them? Let's redirect admins to /admin if they hit /kurye
      if (payload?.role === 'ADMIN') {
        return NextResponse.redirect(new URL('/admin', request.url))
      }
      return NextResponse.redirect(new URL('/admin/login', request.url))
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/admin/:path*', '/admin', '/kurye/:path*', '/kurye'],
}
