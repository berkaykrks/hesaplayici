import { NextResponse } from "next/server";
import { writeFile, mkdir } from "fs/promises"; // mkdir eklendi
import path from "path";

export async function POST(request: Request) {
  try {
    const data = await request.formData();
    const file: File | null = data.get("file") as unknown as File;

    if (!file) {
      return NextResponse.json({ success: false, message: "Dosya bulunamadı" }, { status: 400 });
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Dosya ismini temizle ve benzersiz yap
    const cleanName = file.name.replace(/[^a-zA-Z0-9.]/g, "_");
    const filename = `${Date.now()}_${cleanName}`;
    
    // Klasör yolunu belirle
    const uploadDir = path.join(process.cwd(), "uploads");


    // 🔥 KRİTİK HAMLE: Klasör yoksa oluştur!
    try {
      await mkdir(uploadDir, { recursive: true });
    } catch (e) {
      // Klasör zaten varsa hata verme, devam et
    }

    const filePath = path.join(uploadDir, filename);

    // Dosyayı yaz
    await writeFile(filePath, buffer);

    // Resmin adresi
    const fileUrl = `/api/image/${filename}`;

    return NextResponse.json({ success: true, url: fileUrl });
    
  } catch (error) {
    console.error("Yükleme hatası:", error);
    return NextResponse.json({ success: false, message: "Yükleme başarısız oldu" }, { status: 500 });
  }
}