import { getDynamicSeo } from "@/lib/seo";
import IdealKiloAraci from "@/components/IdealKiloAraci"; // 1. adımda oluşturduğun dosya
import { checkToolStatus } from "@/lib/guard";

// --- SEO AYARI (SERVER TARAFI) ---
export async function generateMetadata() {
  return await getDynamicSeo("/ideal-kilo", {
    title: "İdeal Kilo Hesaplama (VKİ) - Vücut Kitle Endeksi",
    description: "Boy ve kilonuza göre vücut kitle indeksinizi hesaplayın. Sağlıklı kilonuzu ve obezite durumunuzu anında öğrenin.",
    keywords: ["ideal kilo", "vki hesaplama", "vücut kitle endeksi", "boy kilo endeksi"]
  });
}

// --- SAYFA GÖRÜNÜMÜ ---
export default async function IdealKiloPage() {
  await checkToolStatus("ideal-kilo");
  return (
    <>
      <IdealKiloAraci />
    </>
  );
}