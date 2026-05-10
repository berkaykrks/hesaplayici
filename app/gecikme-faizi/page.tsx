import { getDynamicSeo } from "@/lib/seo";
import GecikmeFaiziAraci from "@/components/GecikmeFaiziAraci"; // 1. adımda oluşturduğun dosya
import { checkToolStatus } from "@/lib/guard";

// --- SEO AYARI (SERVER TARAFI) ---
export async function generateMetadata() {
  return await getDynamicSeo("/gecikme-faizi", {
    title: "Gecikme Faizi Hesaplama - Kanuni Faiz Hesabı",
    description: "Ödenmemiş borçlarınız veya faturalarınız için yasal gecikme faizini hesaplayın. Ticari ve adi faiz oranları.",
    keywords: ["gecikme faizi", "faiz hesaplama", "yasal faiz", "temerrüt faizi"]
  });
}

// --- SAYFA GÖRÜNÜMÜ ---
export default async function GecikmeFaiziPage() {
  await checkToolStatus("gecikme-faizi");
  return (
    <>
      <GecikmeFaiziAraci />
    </>
  );
}