import { getDynamicSeo } from "@/lib/seo";
import NotHesaplamaAraci from "@/components/NotHesaplamaAraci"; // 1. adımda oluşturduğun dosya
import { checkToolStatus } from "@/lib/guard";

// --- SEO AYARI (SERVER TARAFI) ---
export async function generateMetadata() {
  return await getDynamicSeo("/not-hesaplama", {
    title: "Not Ortalaması Hesaplama - Takdir Teşekkür Hesapla",
    description: "E-Okul uyumlu takdir teşekkür hesaplama robotu. Dönem sonu not ortalamanızı ve belge durumunuzu öğrenin.",
    keywords: ["not hesaplama", "takdir teşekkür hesaplama", "not ortalaması", "okul puanı"]
  });
}

// --- SAYFA GÖRÜNÜMÜ ---
export default async function NotPage() {
  await checkToolStatus("not-hesaplama");
  return (
    <>
      <NotHesaplamaAraci />
    </>
  );
}