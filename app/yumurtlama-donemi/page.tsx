import { getDynamicSeo } from "@/lib/seo";
import YumurtlamaDonemiAraci from "@/components/YumurtlamaDonemiAraci"; // 1. adımda oluşturduğun dosya
import { checkToolStatus } from "@/lib/guard";

// --- SEO AYARI (SERVER TARAFI) ---
export async function generateMetadata() {
  return await getDynamicSeo("/yumurtlama-donemi", {
    title: "Yumurtlama Dönemi Hesaplama - En Doğurgan Günler",
    description: "Hamile kalmak için en uygun günleri ve yumurtlama takviminizi hesaplayın. Ovülasyon tarihi hesaplayıcı.",
    keywords: ["yumurtlama dönemi", "ovülasyon hesaplama", "yumurtlama takvimi", "en doğurgan günler"]
  });
}

// --- SAYFA GÖRÜNÜMÜ ---
export default async function YumurtlamaPage() {
  await checkToolStatus("yumurtlama-donemi");
  return (
    <>
      <YumurtlamaDonemiAraci />
    </>
  );
}