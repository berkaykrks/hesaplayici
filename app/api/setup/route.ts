import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";

export async function GET() {
  try {
    // Admin var mı bak
    const adminVarMi = await prisma.admin.findFirst();
    if (adminVarMi) {
      return NextResponse.json({ mesaj: "Zaten admin var!" });
    }

    // Şifreyi şifrele (1234)
    const hash = await bcrypt.hash("1234", 10);

    // Admin oluştur
    await prisma.admin.create({
      data: {
        username: "admin",
        password: hash,
      },
    });

    return NextResponse.json({ mesaj: "Admin oluşturuldu: admin / 1234" });
  } catch (error) {
    return NextResponse.json({ error: "Hata oluştu" }, { status: 500 });
  }
}