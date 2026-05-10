import { getDynamicSeo } from "@/lib/seo";
import GelirVergisiAraci from "@/components/GelirVergisiAraci"; // 1. adımda oluşturduğun dosya
import { checkToolStatus } from "@/lib/guard";

// --- SEO AYARI (SERVER TARAFI) ---
export async function generateMetadata() {
  return await getDynamicSeo("/gelir-vergisi", {
    title: "Gelir Vergisi Hesaplama 2026 - Vergi Dilimleri",
    description: "Yıllık kazancınıza göre ödemeniz gereken gelir vergisini hesaplayın. 2026 güncel vergi dilimleri ve kesintiler.",
    keywords: ["gelir vergisi", "vergi hesaplama", "vergi dilimi", "stopaj hesaplama"]
  });
}

// --- SAYFA GÖRÜNÜMÜ ---
export default async function GelirVergisiPage() {
  await checkToolStatus("gelir-vergisi");  
  return (
    <>
      <GelirVergisiAraci />
    </>
  );
}