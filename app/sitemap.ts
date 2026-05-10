import { MetadataRoute } from "next";
import { prisma } from "@/lib/prisma"; // Prisma'yı import et

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://hesaplıyo.com"; // BURAYA KENDİ DOMAINİNİ YAZ (Canlıdaki)

  // 1. Statik Sayfalar (Elle yazdığın sayfalar)
  const staticPages = [
    "",
    "/tum-araclar",
    "/hakkimizda",
    "/iletisim",
    "/blog",
    "/altin-fiyatlari",
    "/kredi-hesaplama",
    "/kdv-hesaplama",
    "/maas-hesaplama",
    "/ideal-kilo",
    // Diğer araçlarını buraya ekleyebilirsin...
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "daily" as const,
    priority: route === "" ? 1 : 0.8,
  }));

  // 2. Dinamik Blog Yazıları (Veritabanından Çekiyoruz)
  // Eğer 'Post' modelin varsa açarsın, yoksa burayı şimdilik yorum satırı yap
  /*
  const posts = await prisma.post.findMany();
  const blogUrls = posts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: post.updatedAt,
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));
  */

  // Hepsini Birleştir
  return [...staticPages /*, ...blogUrls */];
}