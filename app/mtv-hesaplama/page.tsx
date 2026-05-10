import { getDynamicSeo } from "@/lib/seo";
import MtvHesaplamaAraci from "@/components/MtvHesaplamaAraci"; // 1. adımda oluşturduğun dosya
import { checkToolStatus } from "@/lib/guard";

// --- SEO AYARI (SERVER TARAFI) ---
export async function generateMetadata() {
  return await getDynamicSeo("/mtv-hesaplama", {
    title: "MTV Hesaplama 2026 - Motorlu Taşıtlar Vergisi",
    description: "Aracınızın yaşına ve motor hacmine göre 2026 MTV tutarını hesaplayın. Ocak ve Temmuz taksitlerini öğrenin.",
    keywords: ["mtv hesaplama", "motorlu taşıtlar vergisi", "araç vergisi"]
  });
}

// --- SAYFA GÖRÜNÜMÜ ---
export default async function MtvPage() {
  await checkToolStatus("mtv-hesaplama");
  return (
    <>
      <MtvHesaplamaAraci />
    </>
  );
}