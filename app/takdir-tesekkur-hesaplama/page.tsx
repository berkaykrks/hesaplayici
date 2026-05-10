import { getDynamicSeo } from "@/lib/seo";
import TakdirTesekkurAraci from "@/components/TakdirTesekkurAraci"; // 1. adımda oluşturduğun dosya
import { checkToolStatus } from "@/lib/guard";

// --- SEO AYARI (SERVER TARAFI) ---
export async function generateMetadata() {
  return await getDynamicSeo("/takdir-tesekkur-hesaplama", {
    title: "Takdir Teşekkür Hesaplama - Belge Durumu Öğren",
    description: "Ders notlarınızı girerek Takdir mi yoksa Teşekkür mü alacağınızı anında öğrenin. E-Okul uyumlu hesaplama.",
    keywords: ["takdir teşekkür hesaplama", "belge hesaplama", "karne notu", "e-okul hesaplama"]
  });
}

// --- SAYFA GÖRÜNÜMÜ ---
export default async function TakdirPage() {
  await checkToolStatus("takdir-tesekkur-hesaplama");
  return (
    <>
      <TakdirTesekkurAraci />
    </>
  );
}