import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

const handler = NextAuth({
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        username: { label: "Kullanıcı Adı", type: "text" },
        password: { label: "Şifre", type: "password" },
      },
      async authorize(credentials) {
        // 1. Formdan gelen verileri al
        const { username, password } = credentials || {};

        // 2. .env dosyasındaki doğru bilgiler
        const envUsername = process.env.ADMIN_USERNAME;
        const envPassword = process.env.ADMIN_PASSWORD;

        // 3. Kontrol Et
        if (username === envUsername && password === envPassword) {
          // Giriş Başarılı
          return { 
            id: "super-admin", 
            name: "Yönetici", 
            email: "admin@local", 
            role: "ADMIN" 
          };
        }

        // Hatalıysa null döndür
        return null;
      },
    }),
  ],
  pages: {
    signIn: "/admin/login",
  },
  session: {
    strategy: "jwt",
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        // BURASI DEĞİŞTİ: (user as any) diyerek hatayı susturuyoruz
        token.role = (user as any).role;
      }
      return token;
    },
    async session({ session, token }) {
      if (session?.user) {
        // BURASI DEĞİŞTİ: (session.user as any) ve (token as any)
        (session.user as any).role = (token as any).role;
      }
      return session;
    },
  },
});

export { handler as GET, handler as POST };