import { withAuth } from "next-auth/middleware";

export default withAuth({
  pages: {
    signIn: "/admin/login", // Giriş yapılmamışsa buraya at
  },
});

export const config = {
  // Sadece admin klasörü ve altındakileri koru
  matcher: ["/admin/:path*"], 
};