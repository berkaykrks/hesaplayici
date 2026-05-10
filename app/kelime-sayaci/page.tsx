import { getDynamicSeo } from "@/lib/seo";
import KelimeSayaciAraci from "@/components/KelimeSayaciAraci"; // 1. adımda oluşturduğun dosya
import { checkToolStatus } from "@/lib/guard";

// --- SEO AYARI (SERVER TARAFI) ---
export async function generateMetadata() {
  return await getDynamicSeo("/kelime-sayaci", {
    title: "Online Kelime ve Karakter Sayacı",
    description: "Metninizdeki kelime, karakter, cümle ve paragraf sayısını anında hesaplayın. SEO uyumlu makale kontrolü için ideal.",
    keywords: ["kelime sayacı", "karakter sayacı", "harf sayacı", "makale uzunluğu hesaplama"]
  });
}

// --- SAYFA GÖRÜNÜMÜ ---
export default async function KelimePage() {
  await checkToolStatus("kelime-sayaci");
  return (
    <>
      <KelimeSayaciAraci />
    </>
  );
}