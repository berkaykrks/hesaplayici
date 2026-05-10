import { getDynamicSeo } from "@/lib/seo";
import MaasHesaplamaAraci from "@/components/MaasHesaplamaAraci"; // 1. adımda oluşturduğun dosya
import { checkToolStatus } from "@/lib/guard";

// --- SEO AYARI (SERVER TARAFI) ---
export async function generateMetadata() {
  return await getDynamicSeo("/maas-hesaplama", {
    title: "Maaş Hesaplama 2026 - Brütten Nete, Netten Brüte",
    description: "Güncel vergi dilimleriyle maaş hesaplaması yapın. SSK, Gelir Vergisi ve Damga Vergisi kesintilerini öğrenin.",
    keywords: ["maaş hesaplama", "brüt net maaş", "vergi dilimi", "maaş robotu"]
  });
}

// --- SAYFA GÖRÜNÜMÜ ---
export default async function MaasPage() {
  await checkToolStatus("maas-hesaplama");
  return (
    <>
      <MaasHesaplamaAraci />
    </>
  );
}