import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// Tüm SEO ayarlarını getir
export async function GET() {
  const list = await prisma.pageSeo.findMany();
  return NextResponse.json(list);
}

// Yeni SEO ayarı ekle veya güncelle
export async function POST(request: Request) {
  const body = await request.json();
  const { path, title, description, keywords } = body;

  const upsert = await prisma.pageSeo.upsert({
    where: { path: path },
    update: { title, description, keywords },
    create: { path, title, description, keywords },
  });

  return NextResponse.json(upsert);
}

// app/api/seo/route.ts dosyasının EN ALTINA ekle:

export async function DELETE(request: Request) {
  try {
    const { id } = await request.json(); // Silinecek ID'yi al
    await prisma.pageSeo.delete({
      where: { id },
    });
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: "Silinemedi" }, { status: 500 });
  }
}