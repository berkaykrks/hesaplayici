import { getDynamicSeo } from "@/lib/seo";
import DovizCeviriciAraci from "@/components/DovizCeviriciAraci"; // 1. adımda oluşturduğun dosya
import { checkToolStatus } from "@/lib/guard";

// --- SEO AYARI (SERVER TARAFI) ---
export async function generateMetadata() {
  return await getDynamicSeo("/doviz-cevirici", {
    title: "Canlı Döviz Kurları ve Çevirici - Dolar, Euro",
    description: "Güncel döviz kurları ile anlık çeviri yapın. Dolar, Euro, Sterlin ve diğer para birimlerinin TL karşılığını hesaplayın.",
    keywords: ["döviz çevirici", "dolar kuru", "euro ne kadar", "döviz hesaplama"]
  });
}

// --- SAYFA GÖRÜNÜMÜ ---
export default async function DovizPage() {
  await checkToolStatus("doviz-cevirici");
  return (
    <>
      <DovizCeviriciAraci />
    </>
  );
}