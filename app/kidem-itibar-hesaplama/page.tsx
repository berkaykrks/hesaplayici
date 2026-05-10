import { getDynamicSeo } from "@/lib/seo";
import KidemTazminatiAraci from "@/components/KidemTazminatiAraci"; // Yeni bileşeni çağırıyoruz

// --- 1. SEO AYARLARI (SERVER TARAFI) ---
export async function generateMetadata() {
  return await getDynamicSeo("/kidem-itibar-hesaplama", {
    title: "Kıdem ve İhbar Tazminatı Hesaplama 2026",
    description: "İşten ayrılma durumunda alacağınız kıdem ve ihbar tazminatını güncel tavan ücretlere göre hesaplayın.",
    keywords: ["kıdem tazminatı", "ihbar tazminatı", "tazminat hesaplama"]
  });
}

// --- 2. SAYFA GÖRÜNÜMÜ ---
export default function KidemTazminatiPage() {
  return (
    <>
      {/* Client tarafında çalışan hesaplama aracını çağırıyoruz */}
      <KidemTazminatiAraci />
    </>
  );
}