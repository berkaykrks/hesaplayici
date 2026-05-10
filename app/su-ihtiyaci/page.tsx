import { getDynamicSeo } from "@/lib/seo";
import SuIhtiyaciAraci from "@/components/SuIhtiyaciAraci"; // 1. adımda oluşturduğun dosya
import { checkToolStatus } from "@/lib/guard";

// --- SEO AYARI (SERVER TARAFI) ---
export async function generateMetadata() {
  return await getDynamicSeo("/su-ihtiyaci", {
    title: "Günlük Su İhtiyacı Hesaplama - Ne Kadar Su İçmeliyim?",
    description: "Kilonuza göre günde kaç litre su içmeniz gerektiğini hesaplayın. Sağlıklı yaşam için sıvı takibi.",
    keywords: ["su ihtiyacı", "su hesaplama", "kaç litre su", "sıvı tüketimi"]
  });
}

// --- SAYFA GÖRÜNÜMÜ ---
export default async function SuPage() {
  await checkToolStatus("su-ihtiyaci");
  return (
    <>
      <SuIhtiyaciAraci />
    </>
  );
}