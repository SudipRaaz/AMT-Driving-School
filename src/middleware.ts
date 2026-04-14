import { withAuth } from "next-auth/middleware";

export default withAuth({
  callbacks: {
    authorized: ({ token, req }) => {
      const path = req.nextUrl.pathname;
      if (
        path.startsWith("/admin/login") ||
        path.startsWith("/admin/forgot-password") ||
        path.startsWith("/admin/reset-password")
      ) {
        return true;
      }
      return !!token;
    },
  },
});

export const config = {
  matcher: ["/admin/:path*"],
};
