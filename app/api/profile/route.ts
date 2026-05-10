import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";

export async function PUT(request: Request) {
  try {
    const body = await request.json();
    const { oldPassword, newPassword } = body;

    if (!oldPassword || !newPassword) {
      return NextResponse.json({ error: "Lütfen tüm alanları doldurun." }, { status: 400 });
    }

    // 1. Admini bul (Tek admin olduğu için findFirst kullanıyoruz)
    const admin = await prisma.admin.findFirst();

    if (!admin) {
      return NextResponse.json({ error: "Yönetici bulunamadı." }, { status: 404 });
    }

    // 2. Eski şifreyi kontrol et
    const isMatch = await bcrypt.compare(oldPassword, admin.password);
    if (!isMatch) {
      return NextResponse.json({ error: "Mevcut şifreniz hatalı!" }, { status: 401 });
    }

    // 3. Yeni şifreyi şifrele (Hash)
    const hashedPassword = await bcrypt.hash(newPassword, 10);

    // 4. Güncelle
    await prisma.admin.update({
      where: { id: admin.id },
      data: { password: hashedPassword },
    });

    return NextResponse.json({ success: true, message: "Şifre başarıyla güncellendi." });

  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Sunucu hatası oluştu." }, { status: 500 });
  }
}