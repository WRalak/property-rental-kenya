import { NextRequest, NextResponse } from 'next/server'
import { withAuth } from 'next-auth/middleware'

export default withAuth(
  function middleware(request: NextRequest) {
    // Continue with the request
    return NextResponse.next()
  },
  {
    callbacks: {
      authorized: ({ token }) => {
        // Allow all requests for now - you can add auth logic here
        return true
      },
    },
  }
)

export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
}
