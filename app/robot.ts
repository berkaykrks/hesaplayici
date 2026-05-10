import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = "https://hesaplıyo.com"; // BURAYA KENDİ DOMAINİNİ YAZ

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin/", "/api/"], // Admin paneline ve API'ye girmesinler
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}