import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache"; // <-- BU EKLENDİ

type Props = {
  params: Promise<{ id: string }>;
};

// Durumu (isActive) güncelle
export async function PATCH(request: Request, { params }: Props) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { isActive } = body;

    // 1. Veritabanını Güncelle
    const updatedTool = await prisma.tool.update({
      where: { id },
      data: { isActive },
    });

    // 2. ÖNEMLİ: Admin panelindeki ve ana sayfadaki listeyi tazelemeye zorla!
    // Next.js'e diyoruz ki: "Bu sayfalardaki veriler değişti, önbelleği sil."
    revalidatePath("/admin/tools"); 
    revalidatePath("/tum-araclar");
    revalidatePath("/");

    return NextResponse.json(updatedTool);
    
  } catch (error) {
    console.error("API Hatası:", error); // Terminalde hatayı görmek için
    return NextResponse.json({ error: "Güncelleme hatası" }, { status: 500 });
  }
}