// lib/guard.ts
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";

export async function checkToolStatus(slug: string) {
  // 1. Veritabanından bu aracın durumunu sor
  const tool = await prisma.tool.findUnique({
    where: { slug: slug },
  });

  // 2. Eğer araç bulunursa ve durumu 'KAPALI' (isActive: false) ise...
  if (tool && tool.isActive === false) {
    // ...Kullanıcıyı "Tüm Araçlar" sayfasına geri postala!
    redirect("/tum-araclar");
  }
  
  // Eğer araç açıksa veya veritabanında yoksa hiçbir şey yapma, devam etsin.
}