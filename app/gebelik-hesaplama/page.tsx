import { getDynamicSeo } from "@/lib/seo";
import GebelikHesaplamaAraci from "@/components/GebelikHesaplamaAraci"; // 1. adımda oluşturduğun dosya
import { checkToolStatus } from "@/lib/guard";

// --- SEO AYARI (SERVER TARAFI) ---
export async function generateMetadata() {
  return await getDynamicSeo("/gebelik-hesaplama", {
    title: "Gebelik Hesaplama - Kaç Haftalık Hamileyim?",
    description: "Son adet tarihinize göre gebelik haftanızı ve tahmini doğum tarihinizi hesaplayın. Hafta hafta gebelik takibi.",
    keywords: ["gebelik hesaplama", "kaç haftalık hamileyim", "doğum tarihi hesaplama", "gebelik takvimi"]
  });
}

// --- SAYFA GÖRÜNÜMÜ ---
export default async function GebelikPage() {
  await checkToolStatus("gebelik-hesaplama");
  return (
    <>
      <GebelikHesaplamaAraci />
    </>
  );
}