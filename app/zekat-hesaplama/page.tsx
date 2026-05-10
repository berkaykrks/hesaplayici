import { getDynamicSeo } from "@/lib/seo";
import ZekatHesaplamaAraci from "@/components/ZekatHesaplamaAraci"; // 1. adımda oluşturduğun dosya
import { checkToolStatus } from "@/lib/guard";
// --- SEO AYARI (SERVER TARAFI) ---
export async function generateMetadata() {
  return await getDynamicSeo("/zekat-hesaplama", {
    title: "Zekat Hesaplama - Güncel Nisap Miktarı",
    description: "Altın, döviz ve nakit varlıklarınıza göre vermeniz gereken zekat miktarını hesaplayın. Diyanet uyumlu.",
    keywords: ["zekat hesaplama", "nisap miktarı", "zekat ne kadar", "sadaka hesaplama"]
  });
}

// --- SAYFA GÖRÜNÜMÜ ---
export default async function ZekatPage() {
  await checkToolStatus("zekat-hesaplama");

  return (
    <>
      <ZekatHesaplamaAraci />
    </>
  );
}