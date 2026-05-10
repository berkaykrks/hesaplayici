import { getDynamicSeo } from "@/lib/seo";
import IndirimHesaplamaAraci from "@/components/IndirimHesaplamaAraci"; // 1. adımda oluşturduğun dosya
import { checkToolStatus } from "@/lib/guard";

// --- SEO AYARI (SERVER TARAFI) ---
export async function generateMetadata() {
  return await getDynamicSeo("/indirim-hesaplama", {
    title: "İndirim Hesaplama - Yüzde İndirim Tutarı",
    description: "Bir ürünün indirimli fiyatını ve ne kadar kazancınız olduğunu hesaplayın. %10, %20, %50 indirim hesaplayıcı.",
    keywords: ["indirim hesaplama", "yüzde hesaplama", "indirimli fiyat", "kampanya hesaplama"]
  });
}

// --- SAYFA GÖRÜNÜMÜ ---
export default async function IndirimPage() {
  await checkToolStatus("indirim-hesaplama");
  return (
    <>
      <IndirimHesaplamaAraci />
    </>
  );
}