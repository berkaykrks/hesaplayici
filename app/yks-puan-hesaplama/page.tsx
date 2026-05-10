import { getDynamicSeo } from "@/lib/seo";
import YksPuanHesaplamaAraci from "@/components/YksPuanHesaplamaAraci"; // Yukarıdaki dosyanın adıyla aynı olmalı
import { checkToolStatus } from "@/lib/guard";

// --- SEO AYARI (SERVER TARAFI) ---
export async function generateMetadata() {
  return await getDynamicSeo("/yks-puan-hesaplama", {
    title: "YKS Puan Hesaplama 2026 - TYT ve AYT Puan Robotu",
    description: "ÖSYM katsayıları ile birebir uyumlu YKS puan hesaplama motoru. TYT, AYT ve YDT puanınızı ve sıralamanızı hesaplayın.",
    keywords: ["yks puan hesaplama", "tyt puan hesaplama", "ayt puan hesaplama", "yks sıralama hesaplama"]
  });
}

// --- SAYFA GÖRÜNÜMÜ ---
export default async function YksPage() {
  await checkToolStatus("yks-puan-hesaplama");
  return (
    <>
      <YksPuanHesaplamaAraci />
    </>
  );
}