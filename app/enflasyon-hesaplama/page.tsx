import { getDynamicSeo } from "@/lib/seo";
import EnflasyonHesaplamaAraci from "@/components/EnflasyonHesaplamaAraci"; // 1. adımda oluşturduğun dosya
import { checkToolStatus } from "@/lib/guard";

// --- SEO AYARI (SERVER TARAFI) ---
export async function generateMetadata() {
  return await getDynamicSeo("/enflasyon-hesaplama", {
    title: "Enflasyon Hesaplama - Paranın Değer Kaybı",
    description: "TÜİK verilerine göre enflasyon farkını ve paranın zaman içindeki alım gücü değişimini hesaplayın.",
    keywords: ["enflasyon hesaplama", "kira artış oranı", "tüfe hesaplama", "alım gücü"]
  });
}

// --- SAYFA GÖRÜNÜMÜ ---
export default async function EnflasyonPage() {
  await checkToolStatus("enflasyon-hesaplama");
  return (
    <>
      <EnflasyonHesaplamaAraci />
    </>
  );
}