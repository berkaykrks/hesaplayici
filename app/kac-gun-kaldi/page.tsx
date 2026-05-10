import { getDynamicSeo } from "@/lib/seo";
import KacGunKaldiAraci from "@/components/KacGunKaldiAraci"; // 1. adımda oluşturduğun dosya
import { checkToolStatus } from "@/lib/guard";

// --- SEO AYARI (SERVER TARAFI) ---
export async function generateMetadata() {
  return await getDynamicSeo("/kac-gun-kaldi", {
    title: "Kaç Gün Kaldı? - Tarih ve Süre Hesaplayıcı",
    description: "Seçtiğiniz tarihe kaç gün, kaç saat kaldığını hesaplayın. Bayramlar, sınavlar veya özel günler için geri sayım.",
    keywords: ["kaç gün kaldı", "geri sayım", "tarih hesaplama", "süre hesaplama"]
  });
}

// --- SAYFA GÖRÜNÜMÜ ---
export default async function KacGunKaldiPage() {
  await checkToolStatus("kac-gun-kaldi");
  return (
    <>
      <KacGunKaldiAraci />
    </>
  );
}