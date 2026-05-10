import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// Senin Navbar'daki listenin aynısı
const ARAC_LISTESI = [
  { title: "Kredi Hesaplama", slug: "kredi-hesaplama" },
  { title: "Mevduat Faizi", slug: "mevduat-faizi" },
  { title: "Maaş Hesaplama", slug: "maas-hesaplama" },
  { title: "KDV Hesaplama", slug: "kdv-hesaplama" },
  { title: "Döviz Kurları", slug: "doviz-cevirici" },
  { title: "Altın Fiyatları", slug: "altin-fiyatlari" },
  { title: "MTV Hesaplama", slug: "mtv-hesaplama" },
  { title: "Gecikme Zammı", slug: "gecikme-faizi" },
  { title: "IBAN Doğrulama", slug: "iban-dogrulama" },
  { title: "Enflasyon Hesabı", slug: "enflasyon-hesaplama" },
  { title: "Gelir Vergisi", slug: "gelir-vergisi" },
  { title: "İndirim Hesaplama", slug: "indirim-hesaplama" },
  { title: "Sigara Maliyeti", slug: "sigara-maliyeti" },
  { title: "Zekat Hesaplama", slug: "zekat-hesaplama" },
  { title: "İdeal Kilo (VKI)", slug: "ideal-kilo" },
  { title: "Gebelik Hesaplama", slug: "gebelik-hesaplama" },
  { title: "Kalori İhtiyacı", slug: "kalori-hesaplama" },
  { title: "Su İhtiyacı", slug: "su-ihtiyaci" },
  { title: "Yumurtlama Dönemi", slug: "yumurtlama-donemi" },
  { title: "Not Ortalaması", slug: "not-hesaplama" },
  { title: "Takdir Teşekkür", slug: "takdir-tesekkur-hesaplama" },
  { title: "YKS Puanı", slug: "yks-puan-hesaplama" },
  { title: "LGS Puanı", slug: "lgs-puan-hesaplama" },
  { title: "Kelime Sayacı", slug: "kelime-sayaci" },
  { title: "Yaş Hesaplama", slug: "yas-hesaplama" },
  { title: "Kaç Gün Kaldı?", slug: "kac-gun-kaldi" },
  { title: "Şafak Sayar", slug: "safak-sayar" },
  { title: "Burç Hesaplama", slug: "burc-hesaplama" },
];

export async function GET() {
  try {
    let eklenenSayisi = 0;

    for (const arac of ARAC_LISTESI) {
      // Önce bu araç var mı diye bak
      const varMi = await prisma.tool.findUnique({
        where: { slug: arac.slug }
      });

      // Yoksa ekle
      if (!varMi) {
        await prisma.tool.create({
          data: {
            title: arac.title,
            slug: arac.slug,
            isActive: true, // Varsayılan açık olsun
            views: 0
          }
        });
        eklenenSayisi++;
      }
    }

    return NextResponse.json({ 
      message: `İşlem tamam! ${eklenenSayisi} yeni araç veritabanına eklendi.` 
    });

  } catch (error) {
    return NextResponse.json({ error: "Hata oluştu: " + error }, { status: 500 });
  }
}