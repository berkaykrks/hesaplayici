import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";

export async function GET() {
  try {
    const adminVarMi = await prisma.admin.findFirst();
    if (adminVarMi) {
      return NextResponse.json({ mesaj: "Zaten admin var!" });
    }

    const hash = await bcrypt.hash("1234", 10);

    await prisma.admin.create({
      data: {
        username: "admin",
        password: hash,
      },
    });

    return NextResponse.json({ mesaj: "BAŞARILI! Admin: admin / Şifre: 1234" });
  } catch (error) {
    return NextResponse.json({ error: "Hata: " + error }, { status: 500 });
  }
}