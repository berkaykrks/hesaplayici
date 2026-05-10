import { Suspense } from "react";
import { prisma } from "@/lib/prisma";
import AraclarListesi from "@/components/AraclarListesi"; 
import { getDynamicSeo } from "@/lib/seo";

// SEO AYARLARI
export async function generateMetadata() {
  return await getDynamicSeo("/tum-araclar", {
    title: "Tüm Hesaplama Araçları - Hesaplıyo.com",
    description: "Finanstan sağlığa, eğitimden günlük yaşama kadar ihtiyacınız olan 25+ hesaplama aracı tek sayfada.",
    keywords: ["hesaplama araçları", "tüm hesaplamalar", "online hesaplama"]
  });
}

// SABİT ARAÇ KATALOĞU
const ARAC_KATALOGU = [
    // --- FİNANS ---
    { title: "Kredi Hesaplama", desc: "Taksit ve faiz planı", icon: "fa-credit-card", color: "blue", link: "/kredi-hesaplama" },
    { title: "Mevduat Faizi", desc: "Vadeli hesap getirisi", icon: "fa-vault", color: "blue", link: "/mevduat-faizi" },
    { title: "Maaş Hesaplama", desc: "Brüt / Net maaş", icon: "fa-money-bill-wave", color: "blue", link: "/maas-hesaplama" },
    { title: "Kıdem ve İhbar", desc: "Tazminat hesaplama", icon: "fa-briefcase", color: "slate", link: "/kidem-itibar-hesaplama" }, // <-- YENİ EKLENDİ
    { title: "KDV Hesaplama", desc: "Dahil ve hariç tutar", icon: "fa-percent", color: "blue", link: "/kdv-hesaplama" },
    { title: "Döviz Kurları", desc: "Canlı döviz takibi", icon: "fa-money-bill-transfer", color: "blue", link: "/doviz-cevirici" },
    { title: "Altın Fiyatları", desc: "Canlı altın fiyatları", icon: "fa-medal", color: "blue", link: "/altin-fiyatlari" },
    { title: "MTV Hesaplama", desc: "Motorlu Taşıtlar Vergisi", icon: "fa-car", color: "blue", link: "/mtv-hesaplama" },
    { title: "Gecikme Faizi", desc: "Fatura ve borç faizi", icon: "fa-clock", color: "blue", link: "/gecikme-faizi" },
    { title: "IBAN Doğrulama", desc: "Banka çözümleme", icon: "fa-building-columns", color: "blue", link: "/iban-dogrulama" },
    { title: "Enflasyon Hesabı", desc: "Para değer kaybı", icon: "fa-arrow-trend-up", color: "blue", link: "/enflasyon-hesaplama" },
    { title: "Gelir Vergisi", desc: "Vergi dilimleri", icon: "fa-file-invoice", color: "blue", link: "/gelir-vergisi" },
    { title: "İndirim Hesaplama", desc: "Kampanya hesabı", icon: "fa-tags", color: "purple", link: "/indirim-hesaplama" },
    { title: "Sigara Maliyeti", desc: "Harcama analizi", icon: "fa-smoking", color: "red", link: "/sigara-maliyeti" },
    { title: "Zekat Hesaplama", desc: "Nisab ve zekat", icon: "fa-hand-holding-heart", color: "emerald", link: "/zekat-hesaplama" },

    // --- SAĞLIK ---
    { title: "İdeal Kilo (VKI)", desc: "Sağlıklı yaşam analizi", icon: "fa-weight-scale", color: "rose", link: "/ideal-kilo" },
    { title: "Gebelik Hesaplama", desc: "Hafta hafta gebelik", icon: "fa-baby", color: "pink", link: "/gebelik-hesaplama" },
    { title: "Kalori İhtiyacı", desc: "Kilo alma/verme", icon: "fa-burger", color: "orange", link: "/kalori-hesaplama" },
    { title: "Su İhtiyacı", desc: "Günlük su hedefi", icon: "fa-bottle-water", color: "sky", link: "/su-ihtiyaci" },
    { title: "Yumurtlama Dönemi", desc: "Doğurganlık takvimi", icon: "fa-calendar-check", color: "purple", link: "/yumurtlama-donemi" },

    // --- EĞİTİM ---
    { title: "Not Ortalaması", desc: "Lise ve Üniversite", icon: "fa-calculator", color: "indigo", link: "/not-hesaplama" },
    { title: "Takdir Teşekkür", desc: "Karne belge hesabı", icon: "fa-award", color: "indigo", link: "/takdir-tesekkur-hesaplama" },
    { title: "YKS Puanı", desc: "TYT - AYT Simülasyonu", icon: "fa-university", color: "cyan", link: "/yks-puan-hesaplama" },
    { title: "LGS Puanı", desc: "Lise geçiş puanı", icon: "fa-school", color: "orange", link: "/lgs-puan-hesaplama" },

    // --- PRATİK ---
    { title: "Kelime Sayacı", desc: "SEO ve Karakter", icon: "fa-pen-nib", color: "teal", link: "/kelime-sayaci" },
    { title: "Yaş Hesaplama", desc: "Gün gün yaş analizi", icon: "fa-cake-candles", color: "orange", link: "/yas-hesaplama" },
    { title: "Kaç Gün Kaldı?", desc: "Geri sayım aracı", icon: "fa-hourglass-start", color: "teal", link: "/kac-gun-kaldi" },
    { title: "Şafak Sayar", desc: "Askerlik şafak", icon: "fa-person-military-rifle", color: "green", link: "/safak-sayar" },
    { title: "Burç Hesaplama", desc: "Güneş ve Yükselen", icon: "fa-star", color: "purple", link: "/burc-hesaplama" },
];

export default async function TumAraclarPage() {
  // 1. Veritabanından araç durumlarını çek
  let dbTools: any[] = [];
  try {
      dbTools = await prisma.tool.findMany();
  } catch (error) {
      console.log("Veritabanı bağlantısı yok veya Tool tablosu eksik, varsayılan olarak hepsi aktif.");
  }

  // 2. Statik listeyi veritabanı ile birleştir
  const mergedTools = ARAC_KATALOGU.map((staticTool) => {
    // Linkten slug üretme: "/kredi-hesaplama" -> "kredi-hesaplama"
    const slug = staticTool.link.replace("/", ""); 
    const dbTool = dbTools.find((t: any) => t.slug === slug);
    
    return {
      ...staticTool,
      // Veritabanında varsa oradaki durumu al, yoksa varsayılan olarak AKTİF (true) kabul et
      isActive: dbTool ? dbTool.isActive : true, 
    };
  });

  return (
    <Suspense fallback={<div className="min-h-screen bg-slate-50 py-28 text-center">Yükleniyor...</div>}>
      {/* Veriyi Client Component'e gönderiyoruz */}
      <AraclarListesi araclar={mergedTools} />
    </Suspense>
  );
}