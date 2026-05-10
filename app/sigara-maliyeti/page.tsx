import { getDynamicSeo } from "@/lib/seo";
import SigaraMaliyetiAraci from "@/components/SigaraMaliyetiAraci"; // 1. adımda oluşturduğun dosya
import { checkToolStatus } from "@/lib/guard";

// --- SEO AYARI (SERVER TARAFI) ---
export async function generateMetadata() {
  return await getDynamicSeo("/sigara-maliyeti", {
    title: "Sigara Bırakma ve Maliyet Hesaplama",
    description: "Sigarayı bırakarak ne kadar tasarruf edebileceğinizi hesaplayın. Cebinize ve sağlığınıza olan maliyeti görün.",
    keywords: ["sigara maliyeti", "sigara bırakma", "tasarruf hesaplama"]
  });
}

// --- SAYFA GÖRÜNÜMÜ ---
export default async function SigaraMaliyetiPage() {
  await checkToolStatus("sigara-maliyeti");
  return (
    <>
      <SigaraMaliyetiAraci />
    </>
  );
}