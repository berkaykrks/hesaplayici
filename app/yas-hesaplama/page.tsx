import { getDynamicSeo } from "@/lib/seo";
import YasHesaplamaAraci from "@/components/YasHesaplamaAraci";
import { checkToolStatus } from "@/lib/guard";

// --- 1. SEO AYARLARI (SERVER TARAFI) ---
export async function generateMetadata() {
  return await getDynamicSeo("/yas-hesaplama", {
    title: "Yaş Hesaplama - Tam Olarak Kaç Yaşındayım?",
    description: "Doğum tarihinizi girin; gün, ay ve yıl olarak tam yaşınızı öğrenin. Bir sonraki doğum gününüze kaç gün kaldığını görün.",
    keywords: ["yaş hesaplama", "kaç yaşındayım", "doğum günü hesaplama"]
  });
}

// --- 2. SAYFA GÖRÜNÜMÜ ---
export default async function YasHesaplamaPage() {
  await checkToolStatus("yas-hesaplama");
  return (
    <>
      {/* Client tarafında çalışan hesaplama aracını çağırıyoruz */}
      <YasHesaplamaAraci />
    </>
  );
}