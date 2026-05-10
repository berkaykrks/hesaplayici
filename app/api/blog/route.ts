import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache"; // <-- SİHİRLİ KOMUT

// Bu satır, bu API'nin her zaman taze veri çekmesini sağlar
export const dynamic = 'force-dynamic'; 

// 1. TÜM YAZILARI GETİR (Listeleme)
export async function GET() {
  try {
    const posts = await prisma.post.findMany({
      orderBy: { createdAt: "desc" }, // En yeniler üstte
    });

    return NextResponse.json(posts);
  } catch (error) {
    return NextResponse.json({ error: "Yazılar getirilemedi" }, { status: 500 });
  }
}

// 2. YENİ YAZI EKLE (POST)
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { title, slug, content, imageUrl, category } = body;

    // Veritabanına kaydet
    const newPost = await prisma.post.create({
      data: {
        title,
        slug,
        content,
        imageUrl,
        category,
        published: true,
        views: 0
      },
    });

    // 🔥 EKLEME YAPILINCA LİSTELERİ TAZELE!
    revalidatePath("/admin/blog"); // Admin panelini yenile
    revalidatePath("/blog");       // Blog ana sayfasını yenile
    revalidatePath("/");           // Ana sayfayı yenile

    return NextResponse.json(newPost);
  } catch (error) {
    console.error("Ekleme Hatası:", error);
    return NextResponse.json({ error: "Ekleme başarısız" }, { status: 500 });
  }
}