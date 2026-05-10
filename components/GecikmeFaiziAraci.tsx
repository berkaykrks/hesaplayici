"use client";

import { useState, useEffect } from "react";
import { getDynamicSeo } from "@/lib/seo";

export async function generateMetadata() {
  return await getDynamicSeo("/gecikme-faizi", {
    title: "Gecikme Faizi Hesaplama - Kanuni Faiz Hesabı",
    description: "Ödenmemiş borçlarınız veya faturalarınız için yasal gecikme faizini hesaplayın. Ticari ve adi faiz oranları.",
    keywords: ["gecikme faizi", "faiz hesaplama", "yasal faiz", "temerrüt faizi"]
  });
}

export default function GecikmeFaizi() {
  // --- STATE'LER ---
  const [borcTutari, setBorcTutari] = useState<number | "">("");
  const [vadeTarihi, setVadeTarihi] = useState("");
  const [odemeTarihi, setOdemeTarihi] = useState(new Date().toISOString().split("T")[0]); // Bugün
  const [aylikOran, setAylikOran] = useState<number>(4.50); // Güncel Gecikme Zammı Oranı (Varsayılan)

  // Sonuç State
  const [sonuc, setSonuc] = useState({
    gecikmeGun: 0,
    faizTutari: 0,
    toplamOdeme: 0,
    hesaplandi: false
  });

  // --- HESAPLAMA MOTORU ---
  useEffect(() => {
    if (typeof borcTutari === "number" && borcTutari > 0 && vadeTarihi && odemeTarihi) {
      
      const vade = new Date(vadeTarihi);
      const odeme = new Date(odemeTarihi);
      
      // Tarih Farkı (Milisaniye -> Gün)
      const farkMs = odeme.getTime() - vade.getTime();
      const gunFarki = Math.ceil(farkMs / (1000 * 60 * 60 * 24));

      if (gunFarki > 0) {
        // Formül: (AnaPara * AylıkOran * Gün) / 3000
        // (3000 katsayısı: 100 [yüzde] * 30 [gün])
        const faiz = (borcTutari * aylikOran * gunFarki) / 3000;
        
        setSonuc({
          gecikmeGun: gunFarki,
          faizTutari: faiz,
          toplamOdeme: borcTutari + faiz,
          hesaplandi: true
        });
      } else {
        // Gecikme yoksa veya tarih hatası
        setSonuc({ gecikmeGun: 0, faizTutari: 0, toplamOdeme: borcTutari, hesaplandi: false });
      }

    } else {
      setSonuc({ gecikmeGun: 0, faizTutari: 0, toplamOdeme: 0, hesaplandi: false });
    }
  }, [borcTutari, vadeTarihi, odemeTarihi, aylikOran]);

  // Para Formatı
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("tr-TR", {
      style: "currency",
      currency: "TRY",
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value);
  };

  return (
    <div className="min-h-screen bg-slate-50 pt-32 pb-12 px-4">
      <div className="max-w-6xl mx-auto">
        
        {/* Başlık */}
        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-2">
            Gecikme Faizi Hesaplama
          </h1>
          <p className="text-slate-500 max-w-2xl mx-auto">
            Vadesi geçmiş borçlarınız için işleyecek yasal gecikme faizini ve toplam ödenecek tutarı hesaplayın.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* --- SOL TARA: GİRİŞ FORMU (Cols-5) --- */}
          <div className="lg:col-span-5 bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-slate-100">
            
            {/* Borç Tutarı */}
            <div className="mb-6">
              <label className="block text-sm font-bold text-slate-700 mb-2">Borç Tutarı</label>
              <div className="relative group">
                <input
                  type="number"
                  placeholder="0.00"
                  value={borcTutari}
                  onChange={(e) => setBorcTutari(e.target.value === "" ? "" : parseFloat(e.target.value))}
                  className="w-full pl-4 pr-12 py-4 bg-slate-50 border border-slate-200 rounded-xl text-xl font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">₺</span>
              </div>
            </div>

            {/* Tarihler */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Son Ödeme Tarihi</label>
                    <input
                    type="date"
                    value={vadeTarihi}
                    onChange={(e) => setVadeTarihi(e.target.value)}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 font-medium focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    />
                </div>
                <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Ödeme Yapılacak Tarih</label>
                    <input
                    type="date"
                    value={odemeTarihi}
                    onChange={(e) => setOdemeTarihi(e.target.value)}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 font-medium focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    />
                </div>
            </div>

            {/* Faiz Oranı Ayarı */}
            <div className="mb-4">
              <div className="flex justify-between items-center mb-2">
                 <label className="block text-sm font-bold text-slate-700">Aylık Gecikme Oranı</label>
                 <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded font-bold">Resmi: %4.50</span>
              </div>
              <div className="relative">
                <input
                  type="number"
                  placeholder="4.50"
                  value={aylikOran}
                  onChange={(e) => setAylikOran(parseFloat(e.target.value))}
                  className="w-full pl-4 pr-12 py-3 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">%</span>
              </div>
              <p className="text-xs text-slate-400 mt-2">
                * Kamu alacakları için uygulanan güncel gecikme zammı oranı varsayılan olarak gelir.
              </p>
            </div>

          </div>

          {/* --- SAĞ TARA: SONUÇ KARTI (Cols-7) --- */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Büyük Sonuç Kartı */}
            <div className={`bg-white p-8 rounded-3xl shadow-xl shadow-slate-200/60 border border-slate-100 relative overflow-hidden transition-all duration-300 ${sonuc.gecikmeGun > 0 ? 'ring-2 ring-blue-500/20' : ''}`}>
                
                <div className="relative z-10 flex flex-col gap-6">
                    <div className="flex justify-between items-start">
                        <div>
                             <h3 className="text-slate-500 font-medium mb-1">Toplam Ödenecek Tutar</h3>
                             <div className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
                                {formatCurrency(sonuc.toplamOdeme)}
                            </div>
                        </div>
                        {sonuc.gecikmeGun > 0 && (
                            <div className="bg-rose-50 border border-rose-100 text-rose-600 px-4 py-2 rounded-xl text-center">
                                <span className="block text-2xl font-bold">{sonuc.gecikmeGun}</span>
                                <span className="text-xs font-bold uppercase">Gün Gecikme</span>
                            </div>
                        )}
                    </div>

                    <div className="h-px bg-slate-100 w-full"></div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <span className="block text-xs text-slate-400 uppercase tracking-wider mb-1">Ana Para</span>
                            <span className="text-xl font-bold text-slate-700">{borcTutari ? formatCurrency(borcTutari as number) : "0,00 ₺"}</span>
                        </div>
                        <div>
                            <span className="block text-xs text-slate-400 uppercase tracking-wider mb-1">Hesaplanan Faiz</span>
                            <span className="text-xl font-bold text-rose-500">+{formatCurrency(sonuc.faizTutari)}</span>
                        </div>
                    </div>
                </div>

                {/* Arkaplan Süslemesi */}
                <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-blue-50 rounded-full blur-[50px] opacity-60 pointer-events-none"></div>
            </div>

            {/* Uyarı Kutusu */}
            {sonuc.gecikmeGun > 30 && (
                <div className="bg-orange-50 border border-orange-100 p-4 rounded-xl flex gap-3 animate-in fade-in slide-in-from-bottom-2">
                    <i className="fa-solid fa-triangle-exclamation text-orange-500 mt-1"></i>
                    <div>
                        <h4 className="text-sm font-bold text-orange-800">Uzun Süreli Gecikme</h4>
                        <p className="text-xs text-orange-600 mt-1">
                            Borcunuz 30 günden fazla gecikmiş. Yasal takip başlatılmaması için ilgili kurumla iletişime geçmeniz önerilir.
                        </p>
                    </div>
                </div>
            )}

            {!sonuc.hesaplandi && (
                 <div className="flex items-center gap-3 text-slate-400 bg-slate-50 p-4 rounded-xl border border-slate-100 border-dashed">
                    <i className="fa-solid fa-calculator"></i>
                    <span className="text-sm">Hesaplama yapmak için borç tutarı ve tarihleri giriniz.</span>
                 </div>
            )}

          </div>

        </div>

        {/* --- SEO METNİ --- */}
        <div className="mt-16 border-t border-slate-200 pt-10">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Gecikme Faizi Nasıl Hesaplanır?</h2>
            <div className="prose prose-slate text-slate-500 max-w-none">
                <p>
                    Gecikme faizi (veya gecikme zammı), bir borcun vadesinde ödenmemesi durumunda, geçen her gün için ana paraya eklenen cezai tutardır. 
                </p>
                <p>
                    <strong>Hesaplama Formülü:</strong> <br/>
                    <code>(Borç Tutarı x Aylık Faiz Oranı x Gecikilen Gün Sayısı) / 3000</code>
                </p>
                <p>
                    Türkiye'de <strong>Amme Alacakları</strong> (Vergi, SGK vb.) için uygulanan gecikme zammı oranı Cumhurbaşkanı kararı ile belirlenir. 
                    Özel sektör borçlarında (fatura, kredi kartı) ise sözleşmedeki temerrüt faiz oranları geçerlidir.
                </p>
            </div>
        </div>

      </div>
    </div>
  );
}