import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST() {
  try {
    // Yeni bir ziyaret kaydı oluştur
    await prisma.visit.create({
      data: {} // Sadece tarih (createdAt) otomatik atılacak
    });
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: "Takip hatası" }, { status: 500 });
  }
}