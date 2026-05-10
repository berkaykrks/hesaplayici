import { getDynamicSeo } from "@/lib/seo";
import KrediHesaplamaAraci from "@/components/KrediHesaplamaAraci"; // 1. adımda oluşturduğun dosya
import { checkToolStatus } from "@/lib/guard";

// --- SEO AYARI (SERVER TARAFI) ---
export async function generateMetadata() {
  return await getDynamicSeo("/kredi-hesaplama", {
    title: "Kredi Hesaplama Aracı - İhtiyaç, Taşıt, Konut Kredisi",
    description: "En uygun kredi faiz oranlarıyla hesaplama yapın. Aylık taksit tutarınızı ve geri ödeme planınızı hemen oluşturun.",
    keywords: ["kredi hesaplama", "kredi faiz oranları", "konut kredisi", "ihtiyaç kredisi"]
  });
}

// --- SAYFA GÖRÜNÜMÜ ---
export default async function KrediHesaplamaPage() {
  await checkToolStatus("kredi-hesaplama");
  return (
    <>
      {/* Hesaplama aracını buradan çağırıyoruz */}
      <KrediHesaplamaAraci />
    </>
  );
}