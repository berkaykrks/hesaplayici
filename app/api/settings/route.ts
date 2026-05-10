import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// Ayarları Panele Getirmek İçin
export async function GET() {
  const settings = await prisma.settings.findFirst();
  return NextResponse.json(settings || {});
}

// Ayarları Kaydetmek İçin
export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // Formdan gelen tüm verileri (Google + Sosyal Medya) alıyoruz
    const { 
      googleSiteVerification, 
      adsenseId,
      twitter,
      instagram,
      linkedin,
      email,
      phone
    } = body;

    // Veritabanında kayıt var mı bak
    const firstSettings = await prisma.settings.findFirst();

    if (firstSettings) {
      // Varsa güncelle
      await prisma.settings.update({
        where: { id: firstSettings.id },
        data: { 
          googleSiteVerification, 
          adsenseId, 
          twitter, 
          instagram, 
          linkedin, 
          email, 
          phone 
        },
      });
    } else {
      // Yoksa sıfırdan oluştur
      await prisma.settings.create({
        data: { 
          googleSiteVerification, 
          adsenseId, 
          twitter, 
          instagram, 
          linkedin, 
          email, 
          phone 
        },
      });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: "Ayarlar kaydedilemedi" }, { status: 500 });
  }
}