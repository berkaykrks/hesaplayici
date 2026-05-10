import { getDynamicSeo } from "@/lib/seo";
import BurcHesaplamaAraci from "@/components/BurcHesaplamaAraci"; // 1. adımda oluşturduğun dosya
import { checkToolStatus } from "@/lib/guard";
// --- SEO AYARI (SERVER TARAFI) ---
export async function generateMetadata() {
  return await getDynamicSeo("/burc-hesaplama", {
    title: "Burç Hesaplama - Yükselen ve Güneş Burcu Öğren",
    description: "Doğum tarihinize ve saatinize göre burcunuzu ve yükselen burcunuzu hesaplayın. Astroloji analizi.",
    keywords: ["burç hesaplama", "yükselen burç", "güneş burcu", "astroloji hesaplama"]
  });
}

// --- SAYFA GÖRÜNÜMÜ ---
export default async function BurcPage() {
  await checkToolStatus("burc-hesaplama");
  return (
    <>
      <BurcHesaplamaAraci />
    </>
  );
}