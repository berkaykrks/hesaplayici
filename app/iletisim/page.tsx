import { getDynamicSeo } from "@/lib/seo";
import IletisimFormu from "@/components/IletisimFormu"; // 1. adımda oluşturduğun dosya

// --- SEO AYARI (SERVER TARAFI) ---
export async function generateMetadata() {
  return await getDynamicSeo("/iletisim", {
    title: "İletişim - Hesaplıyo.com",
    description: "Bizimle iletişime geçin. Soru, görüş, öneri ve reklam işbirlikleri için iletişim formunu kullanabilirsiniz.",
    keywords: ["iletişim", "bize ulaşın", "hesaplıyo iletişim", "destek"]
  });
}

// --- SAYFA GÖRÜNÜMÜ ---
export default function IletisimPage() {
  return (
    <>
      <IletisimFormu />
    </>
  );
}