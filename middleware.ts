import { createMiddlewareClient } from '@supabase/auth-helpers-nextjs'
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export async function middleware(req: NextRequest) {
  const res = NextResponse.next()
  const supabase = createMiddlewareClient({ req, res })

  // Refresh session if expired
  const { data: { session } } = await supabase.auth.getSession()

  // Handle subdomain routing for institutes
  const hostname = req.headers.get('host') || ''
  const parts = hostname.split('.')
  const subdomain = parts[0]
  
  // Check if this is an institute subdomain (not www, admin, api, etc.)
  const isInstituteSubdomain = !['www', 'admin', 'api', 'localhost', '127'].includes(subdomain) && 
                               parts.length > 2 && 
                               !hostname.startsWith('localhost') &&
                               !hostname.startsWith('127.0.0.1')

  // Redirect institute subdomains to /institute path
  if (isInstituteSubdomain && req.nextUrl.pathname === '/') {
    const url = req.nextUrl.clone()
    url.pathname = '/institute'
    return NextResponse.redirect(url)
  }

  // Protect dashboard routes
  if (req.nextUrl.pathname.startsWith('/dashboard')) {
    if (!session) {
      const url = req.nextUrl.clone()
      if (isInstituteSubdomain) {
        url.pathname = '/institute'
      } else {
        url.pathname = '/admin/login'
      }
      return NextResponse.redirect(url)
    }

    // Get user profile to check role
    const { data: profile } = await supabase
      .from('profiles')
      .select(`
        role, 
        institute_id,
        institutes!inner(subdomain)
      `)
      .eq('id', session.user.id)
      .single()

    if (!profile) {
      const url = req.nextUrl.clone()
      url.pathname = isInstituteSubdomain ? '/institute' : '/admin/login'
      return NextResponse.redirect(url)
    }

    // Verify user belongs to the correct institute for subdomain access
    if (isInstituteSubdomain && (profile as any).institutes?.subdomain !== subdomain) {
      const url = req.nextUrl.clone()
      url.pathname = '/institute'
      return NextResponse.redirect(url)
    }

    // Check if user is accessing the correct role dashboard
    const pathRole = req.nextUrl.pathname.split('/')[2]
    if (pathRole && profile.role !== pathRole) {
      const url = req.nextUrl.clone()
      url.pathname = `/dashboard/${profile.role}`
      return NextResponse.redirect(url)
    }
  }

  // Protect admin routes
  if (req.nextUrl.pathname.startsWith('/admin')) {
    if (!session) {
      const url = req.nextUrl.clone()
      url.pathname = '/admin/login'
      return NextResponse.redirect(url)
    }

    const { data: profile } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', session.user.id)
      .single()

    if (!profile || !['superadmin', 'admin'].includes(profile.role)) {
      const url = req.nextUrl.clone()
      url.pathname = '/admin/login'
      return NextResponse.redirect(url)
    }
  }

  return res
}

export const config = {
  matcher: ['/dashboard/:path*', '/admin/:path*', '/((?!api|_next/static|_next/image|favicon.ico).*)']
}