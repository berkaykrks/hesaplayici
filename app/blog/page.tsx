import { getDynamicSeo } from "@/lib/seo";
import BlogListesi from "@/components/BlogListesi"; // 1. adımda oluşturduğun dosya

// --- SEO AYARI (SERVER TARAFI) ---
export async function generateMetadata() {
  return await getDynamicSeo("/blog", {
    title: "Blog ve Rehberler - Hesaplıyo.com",
    description: "Ekonomi, finans, sağlık ve eğitim üzerine güncel makaleler, rehberler ve ipuçları.",
    keywords: ["blog", "finans rehberi", "ekonomi haberleri", "hesaplama ipuçları"]
  });
}

export const dynamic = 'force-dynamic';
export const revalidate = 0;

// --- SAYFA GÖRÜNÜMÜ ---
export default function BlogPage() {
  return (
    <>
      <BlogListesi />
    </>
  );
}