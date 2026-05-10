import { getDynamicSeo } from "@/lib/seo";
import IbanDogrulamaAraci from "@/components/IbanDogrulamaAraci"; // 1. adımda oluşturduğun dosya
import { checkToolStatus } from "@/lib/guard";

// --- SEO AYARI (SERVER TARAFI) ---
export async function generateMetadata() {
  return await getDynamicSeo("/iban-dogrulama", {
    title: "IBAN Doğrulama ve Çözümleme Aracı",
    description: "IBAN numarasının doğruluğunu kontrol edin. Hangi bankaya ve şubeye ait olduğunu anında öğrenin.",
    keywords: ["iban doğrulama", "iban sorgulama", "iban kontrol", "banka kodu bulma"]
  });
}

// --- SAYFA GÖRÜNÜMÜ ---
export default async function IbanPage() {
  await checkToolStatus("iban-dogrulama");
  return (
    <>
      <IbanDogrulamaAraci />
    </>
  );
}