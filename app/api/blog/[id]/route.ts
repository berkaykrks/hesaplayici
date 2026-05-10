import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache"; // <-- SİHİRLİ KOMUT BU

// Tip Tanımlaması
type Props = {
  params: Promise<{ id: string }>;
};

// 1. TEK BİR YAZIYI GETİR (GET)
export async function GET(request: Request, { params }: Props) {
  try {
    const { id } = await params;

    const post = await prisma.post.findUnique({
      where: { id: id },
    });

    if (!post) {
      return NextResponse.json({ error: "Yazı bulunamadı" }, { status: 404 });
    }

    return NextResponse.json(post);
  } catch (error) {
    return NextResponse.json({ error: "Sunucu hatası" }, { status: 500 });
  }
}

// 2. YAZIYI GÜNCELLE (PUT)
export async function PUT(request: Request, { params }: Props) {
  try {
    const { id } = await params;

    const body = await request.json();
    const { title, slug, content, imageUrl, category } = body;

    const updatedPost = await prisma.post.update({
      where: { id: id },
      data: {
        title,
        slug,
        content,
        imageUrl,
        category,
      },
    });

    // 🔥 GÜNCELLEME SONRASI HAFIZAYI TEMİZLE
    revalidatePath("/admin/blog");
    revalidatePath("/blog");
    revalidatePath("/"); // Ana sayfada da bloglar varsa orayı da yenile

    return NextResponse.json({ success: true, post: updatedPost });
  } catch (error) {
    console.error("Güncelleme Hatası:", error); // Hatayı terminale yaz
    return NextResponse.json({ error: "Güncelleme hatası" }, { status: 500 });
  }
}

// 3. YAZIYI SİL (DELETE)
export async function DELETE(request: Request, { params }: Props) {
  try {
    const { id } = await params;

    // 1. Veritabanından Sil
    await prisma.post.delete({
      where: { id: id },
    });

    // 2. 🔥 SİLME SONRASI HAFIZAYI TEMİZLE (Çok Önemli)
    revalidatePath("/admin/blog"); // Admin panelini tazele
    revalidatePath("/blog");       // Blog listesini tazele
    revalidatePath("/");           // Ana sayfayı tazele

    return NextResponse.json({ success: true, message: "Yazı silindi" });
  } catch (error) {
    console.error("Silme Hatası Detayı:", error); // <-- Terminalde hatayı görmek için
    return NextResponse.json({ error: "Silme işlemi başarısız oldu" }, { status: 500 });
  }
}