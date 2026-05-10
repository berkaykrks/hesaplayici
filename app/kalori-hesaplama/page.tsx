import { getDynamicSeo } from "@/lib/seo";
import KaloriHesaplamaAraci from "@/components/KaloriHesaplamaAraci"; // 1. adımda oluşturduğun dosya
import { checkToolStatus } from "@/lib/guard";

// --- SEO AYARI (SERVER TARAFI) ---
export async function generateMetadata() {
  return await getDynamicSeo("/kalori-hesaplama", {
    title: "Günlük Kalori İhtiyacı Hesaplama - Kilo Verme/Alma",
    description: "Bazal metabolizma hızı ve aktivite düzeyinize göre günlük almanız gereken kaloriyi hesaplayın.",
    keywords: ["kalori hesaplama", "günlük kalori ihtiyacı", "bazal metabolizma", "diyet hesaplama"]
  });
}

// --- SAYFA GÖRÜNÜMÜ ---
export default async function KaloriPage() {
  await checkToolStatus("kalori-hesaplama");

  return (
    <>
      <KaloriHesaplamaAraci />
    </>
  );
}