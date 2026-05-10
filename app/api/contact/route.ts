import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, subject, message } = body;

    // Basit doğrulama
    if (!name || !email || !message) {
      return NextResponse.json({ error: "Lütfen zorunlu alanları doldurun." }, { status: 400 });
    }

    // Veritabanına kaydet
    const newMessage = await prisma.contact.create({
      data: {
        name,
        email,
        subject: subject || "Konusuz",
        message,
      },
    });

    return NextResponse.json({ success: true, data: newMessage });

  } catch (error) {
    console.error("Mesaj hatası:", error);
    return NextResponse.json({ error: "Sunucu hatası oluştu." }, { status: 500 });
  }
}