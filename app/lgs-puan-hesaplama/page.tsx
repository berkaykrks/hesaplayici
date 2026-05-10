import { getDynamicSeo } from "@/lib/seo";
import LgsPuanHesaplamaAraci from "@/components/LgsPuanHesaplamaAraci"; // 1. adımda oluşturduğun dosya
import { checkToolStatus } from "@/lib/guard";

// --- SEO AYARI (SERVER TARAFI) ---
export async function generateMetadata() {
  return await getDynamicSeo("/lgs-puan-hesaplama", {
    title: "LGS Puan Hesaplama 2026 - MEB Uyumlu Robot",
    description: "Güncel MEB katsayıları ile LGS puanınızı ve yüzdelik dilim tahmininizi hesaplayın. Liseye geçiş sınavı simülasyonu.",
    keywords: ["lgs puan hesaplama", "lgs puanı", "lgs yüzdelik dilim", "lise taban puanları"]
  });
}

// --- SAYFA GÖRÜNÜMÜ ---
export default async function LgsPage() {
  await checkToolStatus("lgs-puan-hesaplama");
  return (
    <>
      <LgsPuanHesaplamaAraci />
    </>
  );
}