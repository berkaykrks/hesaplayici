import { getDynamicSeo } from "@/lib/seo";
import SafakSayarAraci from "@/components/SafakSayarAraci"; // 1. adımda oluşturduğun dosya

// --- SEO AYARI (SERVER TARAFI) ---
export async function generateMetadata() {
  return await getDynamicSeo("/safak-sayar", {
    title: "Şafak Sayar 2026 - Askerlik Şafak Hesaplama",
    description: "Tezkere tarihinizi ve kalan şafağınızı hesaplayın. Plaka kodlarına göre şafak sayacı ve askerlik bitiş tarihi.",
    keywords: ["şafak sayar", "askerlik hesaplama", "şafak kaç", "tezkere tarihi"]
  });
}

// --- SAYFA GÖRÜNÜMÜ ---
export default function SafakSayarPage() {
  return (
    <>
      <SafakSayarAraci />
    </>
  );
}