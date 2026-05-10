import { getDynamicSeo } from "@/lib/seo";
import MevduatFaiziAraci from "@/components/MevduatFaiziAraci"; // 1. adımda oluşturduğun dosya
import { checkToolStatus } from "@/lib/guard";

// --- SEO AYARI (SERVER TARAFI) ---
export async function generateMetadata() {
  return await getDynamicSeo("/mevduat-faizi", {
    title: "Mevduat Faizi Hesaplama - 32 Günlük En Yüksek Faiz",
    description: "Bankaların güncel mevduat faiz oranlarını karşılaştırın. Paranızı vadeli hesapta değerlendirerek ne kadar kazanacağınızı hesaplayın.",
    keywords: ["mevduat faizi", "faiz hesaplama", "vadeli hesap", "32 günlük faiz"]
  });
}

// --- SAYFA GÖRÜNÜMÜ ---
export default async function MevduatFaiziPage() {
  await checkToolStatus("mevduat-faizi"); 
  return (
    <>
      <MevduatFaiziAraci />
    </>
  );
}