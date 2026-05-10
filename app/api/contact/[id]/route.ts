import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

type Props = {
  params: Promise<{ id: string }>;
};

// 1. MESAJI GETİR VE "OKUNDU" YAP (GET)
export async function GET(request: Request, { params }: Props) {
  try {
    const { id } = await params;

    // Önce mesajı bul
    const message = await prisma.contact.findUnique({
      where: { id },
    });

    if (!message) {
      return NextResponse.json({ error: "Mesaj bulunamadı" }, { status: 404 });
    }

    // Eğer okunmamışsa, "Okundu" olarak güncelle
    if (!message.isRead) {
      await prisma.contact.update({
        where: { id },
        data: { isRead: true },
      });
    }

    return NextResponse.json(message);
  } catch (error) {
    return NextResponse.json({ error: "Sunucu hatası" }, { status: 500 });
  }
}

// 2. MESAJI SİL (DELETE)
export async function DELETE(request: Request, { params }: Props) {
  try {
    const { id } = await params;

    await prisma.contact.delete({
      where: { id },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: "Silme hatası" }, { status: 500 });
  }
}