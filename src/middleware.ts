import { withAuth } from 'next-auth/middleware';

export default withAuth(
  function middleware() {
    // Add any additional middleware logic here
  },
  {
    callbacks: {
      authorized: ({ token, req }) => {
        const { pathname } = req.nextUrl;

        // Allow access to auth pages
        if (pathname.startsWith('/auth')) {
          return true;
        }

        // Require authentication for protected routes
        if (pathname.startsWith('/owner') || pathname.startsWith('/tenant') || pathname.startsWith('/admin')) {
          return !!token;
        }

        // Check role-based access
        if (pathname.startsWith('/admin')) {
          return token?.role === 'ADMIN';
        }

        if (pathname.startsWith('/owner')) {
          return token?.role === 'OWNER' || token?.role === 'ADMIN';
        }

        return true;
      },
    },
  }
);

export const config = {
  matcher: [
    '/owner/:path*',
    '/tenant/:path*',
    '/admin/:path*',
    '/api/book/:path*',
    '/api/user/:path*',
  ],
};