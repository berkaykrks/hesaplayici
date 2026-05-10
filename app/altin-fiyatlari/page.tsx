import { getDynamicSeo } from "@/lib/seo";
import AltinFiyatlariAraci from "@/components/AltinFiyatlariAraci"; // Yukarıdaki dosya
import { checkToolStatus } from "@/lib/guard";

// --- SEO AYARI (SERVER TARAFI) ---
export async function generateMetadata() {
  return await getDynamicSeo("/altin-fiyatlari", {
    title: "Canlı Altın Fiyatları 2026 - Gram, Çeyrek, Yarım Altın",
    description: "Kapalıçarşı ve serbest piyasa anlık altın fiyatları. Gram, çeyrek, cumhuriyet altını ve bilezik fiyatlarını canlı takip edin.",
    keywords: ["altın fiyatları", "canlı altın", "gram altın", "çeyrek altın"]
  });
}

// --- SAYFA GÖRÜNÜMÜ ---
export default async function AltinPage() {
  await checkToolStatus("altin-fiyatlari");
  return (
    <>
      <AltinFiyatlariAraci />
    </>
  );
}