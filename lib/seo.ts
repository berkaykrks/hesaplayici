// lib/seo.ts
import { prisma } from "@/lib/prisma";
import { Metadata } from "next";

interface DefaultSeo {
  title: string;
  description: string;
  keywords?: string[];
}

export async function getDynamicSeo(path: string, defaults: DefaultSeo): Promise<Metadata> {
  try {
    // Veritabanından o sayfaya ait ayarı bul
    const seo = await prisma.pageSeo.findUnique({
      where: { path: path } // Örn: "/kdv-hesaplama"
    });

    // Veritabanında varsa onu, yoksa senin verdiğin varsayılanı kullan
    return {
      title: seo?.title || defaults.title,
      description: seo?.description || defaults.description,
      keywords: seo?.keywords?.split(",") || defaults.keywords || ["hesaplama", "araçlar"],
      // Ekstra: OpenGraph (Sosyal Medya) ayarlarını da otomatik yapalım
      openGraph: {
        title: seo?.title || defaults.title,
        description: seo?.description || defaults.description,
      }
    };
  } catch (error) {
    // Hata olursa (db bağlantısı vs) varsayılanı döndür, site çökmesin
    return {
      title: defaults.title,
      description: defaults.description,
    };
  }
}