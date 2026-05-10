import { Inter } from "next/font/google"; 
import "./globals.css"; 
import { prisma } from "@/lib/prisma";
import Script from "next/script"; // Script bileşeni zaten ekli, bunu kullanacağız
import Navbar from "@/components/Navbar"; 
import Footer from "@/components/Footer"; 

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Hesaplıyo - Hesaplama Araçları",
  description: "En pratik hesaplama araçları.",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  // 1. Ayarları Veritabanından Çek
  const settings = await prisma.settings.findFirst();

  return (
    <html lang="tr">
      <head>
        {/* --- KRİTİK EKLEME: FONTAWESOME (LOGOLAR İÇİN) --- */}
        <link 
          rel="stylesheet" 
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" 
          integrity="sha512-DTOQO9RWCH3ppGqcWaEA1BIZOC6xxalwEsw9c2QQeAIftl+Vegovlnee1c9QX4TctnWMn13TZye+giMm8e2LwA==" 
          crossOrigin="anonymous" 
          referrerPolicy="no-referrer" 
        />

        {/* --- GOOGLE SEARCH CONSOLE KODU --- */}
        {settings?.googleSiteVerification && (
          <meta name="google-site-verification" content={settings.googleSiteVerification} />
        )}
      </head>
      
      <body className={`${inter.className} bg-slate-50 text-slate-900`}>
        
        {/* --- 1. GOOGLE ANALYTICS (YENİ EKLENEN KISIM) --- */}
        <Script
          strategy="afterInteractive"
          src="https://www.googletagmanager.com/gtag/js?id=G-C0ZY6Y3S57"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-C0ZY6Y3S57');
          `}
        </Script>
        {/* ----------------------------------------------- */}

        {/* --- 2. GOOGLE ADSENSE KODU --- */}
        {settings?.adsenseId && (
          <Script
            id="adsense-init"
            async
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${settings.adsenseId}`}
            crossOrigin="anonymous"
            strategy="afterInteractive"
          />
        )}

        {/* --- NAVBAR --- */}
        <Navbar />

        {/* --- SAYFA İÇERİĞİ --- */}
        <main className="min-h-screen">
            {children}
        </main>

        {/* --- FOOTER --- */}
        <Footer />

      </body>
    </html>
  );
}