import { NextResponse, userAgent, type NextRequest } from 'next/server'

/**
 * Adaptive site: phones get their own design.
 * A phone's request for /, /about, /guides… is rewritten (same URL in the address bar) to the
 * mobile routes under app/(frontend)/m, which have their own layout and section designs.
 * Tablets and desktops get the desktop routes. Both stay statically generated.
 *
 * Override on any device: ?view=mobile or ?view=desktop (remembered in a cookie; ?view=auto clears it).
 */
const COOKIE = 'kuru-view'

export function proxy(req: NextRequest) {
  const { pathname, searchParams } = req.nextUrl
  const asked = searchParams.get('view')
  const saved = req.cookies.get(COOKIE)?.value
  const forced = asked === 'mobile' || asked === 'desktop' ? asked : asked === 'auto' ? null : saved
  const mobile = forced ? forced === 'mobile' : userAgent(req).device.type === 'mobile'

  const res = mobile
    ? NextResponse.rewrite(new URL(`/m${pathname === '/' ? '' : pathname}${req.nextUrl.search}`, req.url))
    : NextResponse.next()
  if (asked === 'mobile' || asked === 'desktop') res.cookies.set(COOKIE, asked, { path: '/', maxAge: 60 * 60 * 24 * 30, sameSite: 'lax' })
  if (asked === 'auto') res.cookies.delete(COOKIE)
  // caches must keep the phone and desktop versions of a URL apart
  res.headers.set('Vary', 'User-Agent, Cookie')
  return res
}

export const config = {
  // pages only: not the admin, the API, Next internals, the mobile routes themselves or files with an extension
  matcher: ['/((?!admin|api|_next|m/|m$|.*\\.).*)'],
}
