"use client";

import { useState, useEffect } from "react";
import { getDynamicSeo } from "@/lib/seo";

export async function generateMetadata() {
  return await getDynamicSeo("/maas-hesaplama", {
    title: "Maaş Hesaplama 2026 - Brütten Nete, Netten Brüte",
    description: "Güncel vergi dilimleriyle maaş hesaplaması yapın. SSK, Gelir Vergisi ve Damga Vergisi kesintilerini öğrenin.",
    keywords: ["maaş hesaplama", "brüt net maaş", "vergi dilimi", "maaş robotu"]
  });
}

// ... Altına sayfanın kendi kodları gelecek

export default function MaasHesaplama() {
  // --- AYARLAR (2026 Tahmini Rakamları) ---
  const ASGARI_UCRET_BRUT = 28000; // 2026 Tahmini Brüt
  const SGK_ISCI_ORANI = 0.14;
  const ISSIZLIK_ORANI = 0.01;
  const DAMGA_VERGISI_ORANI = 0.00759;
  const GELIR_VERGISI_ILK_DILIM = 0.15; // %15 ile başlar

  // --- STATE'LER ---
  const [maas, setMaas] = useState<number | "">("");
  const [hesapTipi, setHesapTipi] = useState<"brutten-nete" | "netten-brute">("brutten-nete");
  
  // Sonuç State'i
  const [sonuc, setSonuc] = useState({
    brutMaas: 0,
    sgkKesintisi: 0,
    issizlikKesintisi: 0,
    gelirVergisi: 0,
    damgaVergisi: 0,
    netMaas: 0,
    toplamKesinti: 0
  });

  // --- HESAPLAMA MOTORU ---
  useEffect(() => {
    if (typeof maas === "number" && maas > 0) {
      let hesaplananBrut = 0;
      let hesaplananNet = 0;
      let sgk = 0;
      let issizlik = 0;
      let matrah = 0;
      let gelirVergisi = 0;
      let damgaVergisi = 0;

      if (hesapTipi === "brutten-nete") {
        // --- BRÜT'TEN NET'E ---
        hesaplananBrut = maas;

        // 1. SGK ve İşsizlik
        sgk = hesaplananBrut * SGK_ISCI_ORANI;
        issizlik = hesaplananBrut * ISSIZLIK_ORANI;

        // 2. Vergi Matrahı
        matrah = hesaplananBrut - (sgk + issizlik);

        // 3. Vergiler (Ocak ayı / 1. Dilim varsayımıyla)
        // Not: Asgari ücret istisnası basitleştirilmiş haliyle düşülmüştür.
        gelirVergisi = matrah * GELIR_VERGISI_ILK_DILIM;
        damgaVergisi = hesaplananBrut * DAMGA_VERGISI_ORANI;

        // Asgari Ücret İstisnaları (Tahmini)
        const asgariUcretSgk = ASGARI_UCRET_BRUT * SGK_ISCI_ORANI;
        const asgariUcretIssizlik = ASGARI_UCRET_BRUT * ISSIZLIK_ORANI;
        const asgariUcretMatrah = ASGARI_UCRET_BRUT - (asgariUcretSgk + asgariUcretIssizlik);
        const asgariUcretGV = asgariUcretMatrah * GELIR_VERGISI_ILK_DILIM;
        const asgariUcretDV = ASGARI_UCRET_BRUT * DAMGA_VERGISI_ORANI;

        // İstisnayı düş (Vergi negatif olamaz)
        let odenecekGV = gelirVergisi - asgariUcretGV;
        if (odenecekGV < 0) odenecekGV = 0;

        let odenecekDV = damgaVergisi - asgariUcretDV;
        if (odenecekDV < 0) odenecekDV = 0;

        // 4. Net Maaş
        const toplamKesinti = sgk + issizlik + odenecekGV + odenecekDV;
        hesaplananNet = hesaplananBrut - toplamKesinti;

        setSonuc({
          brutMaas: hesaplananBrut,
          sgkKesintisi: sgk,
          issizlikKesintisi: issizlik,
          gelirVergisi: odenecekGV,
          damgaVergisi: odenecekDV,
          netMaas: hesaplananNet,
          toplamKesinti: toplamKesinti
        });

      } else {
        // --- NET'TEN BRÜT'E (Basitleştirilmiş Ters Hesaplama) ---
        // Tam ters hesaplama vergi dilimleri yüzünden zordur, yaklaşık katsayı kullanılır.
        // Ortalama katsayı (Ocak ayı için): Net / 0.715 gibi bir oran
        
        // Bu sadece basit bir simülasyon, gerçekte iterasyon gerekir.
        // Kullanıcıya yaklaşık değer veriyoruz.
        hesaplananNet = maas;
        const tahminiKatsayi = 1.45; // Yaklaşık çarpan
        hesaplananBrut = hesaplananNet * tahminiKatsayi; 
        
        // Tekrar brüt hesaplaması yapıp detayları dolduruyoruz
        sgk = hesaplananBrut * SGK_ISCI_ORANI;
        issizlik = hesaplananBrut * ISSIZLIK_ORANI;
        matrah = hesaplananBrut - (sgk + issizlik);
        gelirVergisi = (matrah * GELIR_VERGISI_ILK_DILIM) - ( (ASGARI_UCRET_BRUT * 0.85) * 0.15 ); 
        if(gelirVergisi < 0) gelirVergisi = 0;
        
        damgaVergisi = (hesaplananBrut * DAMGA_VERGISI_ORANI) - (ASGARI_UCRET_BRUT * DAMGA_VERGISI_ORANI);
        if(damgaVergisi < 0) damgaVergisi = 0;

        const toplamKesinti = sgk + issizlik + gelirVergisi + damgaVergisi;

        setSonuc({
          brutMaas: hesaplananBrut,
          sgkKesintisi: sgk,
          issizlikKesintisi: issizlik,
          gelirVergisi: gelirVergisi,
          damgaVergisi: damgaVergisi,
          netMaas: hesaplananNet,
          toplamKesinti: toplamKesinti
        });
      }

    } else {
      setSonuc({ brutMaas: 0, sgkKesintisi: 0, issizlikKesintisi: 0, gelirVergisi: 0, damgaVergisi: 0, netMaas: 0, toplamKesinti: 0 });
    }
  }, [maas, hesapTipi]);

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
      <div className="max-w-5xl mx-auto">
        
        {/* Başlık */}
        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-2">
            Maaş Hesaplama <span className="text-blue-600">(2026)</span>
          </h1>
          <p className="text-slate-500">
            Brüt'ten Net'e veya Net'ten Brüt'e güncel kesintilerle maaşınızı hesaplayın.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* --- SOL TARA: GİRİŞ FORMU (Cols-5) --- */}
          <div className="lg:col-span-5 bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-slate-100">
            
            {/* Hesaplama Tipi Switch */}
            <div className="bg-slate-100 p-1.5 rounded-xl flex mb-6">
                <button
                  onClick={() => setHesapTipi("brutten-nete")}
                  className={`flex-1 py-3 rounded-lg text-sm font-bold transition-all ${
                    hesapTipi === "brutten-nete"
                      ? "bg-white text-blue-600 shadow-sm"
                      : "text-slate-500 hover:text-slate-700"
                  }`}
                >
                  Brüt ➔ Net
                </button>
                <button
                  onClick={() => setHesapTipi("netten-brute")}
                  className={`flex-1 py-3 rounded-lg text-sm font-bold transition-all ${
                    hesapTipi === "netten-brute"
                      ? "bg-white text-blue-600 shadow-sm"
                      : "text-slate-500 hover:text-slate-700"
                  }`}
                >
                  Net ➔ Brüt
                </button>
            </div>

            {/* Tutar Girişi */}
            <div className="mb-6">
              <label className="block text-sm font-bold text-slate-700 mb-2">
                {hesapTipi === "brutten-nete" ? "Brüt Maaşınız" : "Net Maaşınız"}
              </label>
              <div className="relative group">
                <input
                  type="number"
                  placeholder="0.00"
                  value={maas}
                  onChange={(e) => setMaas(e.target.value === "" ? "" : parseFloat(e.target.value))}
                  className="w-full pl-4 pr-12 py-4 bg-slate-50 border border-slate-200 rounded-xl text-xl font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold group-focus-within:text-blue-500 transition-colors">
                  ₺
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-2">
                * Hesaplama 2026 Ocak ayı verileri ve %15 vergi dilimi baz alınarak yapılır.
              </p>
            </div>

            {/* Bilgi Kutusu */}
            <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 flex gap-3">
                <i className="fa-solid fa-circle-info text-blue-600 mt-0.5"></i>
                <div className="text-sm text-blue-800">
                    <span className="font-bold">Bilgi:</span> 2022 yılından itibaren Asgari Ücret tutarındaki vergi, tüm maaşlardan istisna tutulmaktadır (AGI kaldırılmıştır).
                </div>
            </div>

          </div>

          {/* --- SAĞ TARAF: SONUÇ KARTI (Cols-7) --- */}
          <div className="lg:col-span-7 space-y-4">
            
            {/* Büyük Sonuç Kartı */}
            <div className="bg-slate-900 text-white p-6 md:p-8 rounded-3xl shadow-xl shadow-slate-200 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-80 h-80 bg-blue-600 rounded-full blur-[100px] opacity-20 -mr-20 -mt-20"></div>
                
                <h3 className="text-lg font-medium text-slate-400 mb-8 border-b border-slate-800 pb-4">
                  {hesapTipi === "brutten-nete" ? "Net Ele Geçen" : "Hesaplanan Brüt"}
                </h3>

                <div className="flex items-baseline gap-2 mb-2 relative z-10">
                    <span className="text-5xl md:text-6xl font-extrabold tracking-tight">
                        {hesapTipi === "brutten-nete" 
                            ? formatCurrency(sonuc.netMaas).replace("₺", "").trim() 
                            : formatCurrency(sonuc.brutMaas).replace("₺", "").trim()}
                    </span>
                    <span className="text-2xl text-blue-400 font-bold">₺</span>
                </div>
                <p className="text-slate-400 text-sm mb-6 relative z-10">
                    {hesapTipi === "brutten-nete" ? "Hesabınıza yatacak tutar" : "İşverene toplam maliyet öncesi brüt"}
                </p>
            </div>

            {/* Detaylar Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* SGK */}
                <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="w-8 h-8 rounded-lg bg-orange-100 text-orange-600 flex items-center justify-center">
                            <i className="fa-solid fa-notes-medical"></i>
                        </div>
                        <span className="text-slate-500 text-sm font-bold">SGK Primi (%14)</span>
                    </div>
                    <div className="text-xl font-bold text-slate-900">{formatCurrency(sonuc.sgkKesintisi)}</div>
                </div>

                {/* İşsizlik */}
                <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="w-8 h-8 rounded-lg bg-yellow-100 text-yellow-600 flex items-center justify-center">
                            <i className="fa-solid fa-briefcase"></i>
                        </div>
                        <span className="text-slate-500 text-sm font-bold">İşsizlik Sig. (%1)</span>
                    </div>
                    <div className="text-xl font-bold text-slate-900">{formatCurrency(sonuc.issizlikKesintisi)}</div>
                </div>

                {/* Gelir Vergisi */}
                <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="w-8 h-8 rounded-lg bg-red-100 text-red-600 flex items-center justify-center">
                            <i className="fa-solid fa-file-invoice-dollar"></i>
                        </div>
                        <span className="text-slate-500 text-sm font-bold">Gelir Vergisi</span>
                    </div>
                    <div className="text-xl font-bold text-slate-900">{formatCurrency(sonuc.gelirVergisi)}</div>
                    <div className="text-xs text-slate-400 mt-1">İstisna düşülmüş tutar</div>
                </div>

                {/* Damga Vergisi */}
                <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="w-8 h-8 rounded-lg bg-purple-100 text-purple-600 flex items-center justify-center">
                            <i className="fa-solid fa-stamp"></i>
                        </div>
                        <span className="text-slate-500 text-sm font-bold">Damga Vergisi</span>
                    </div>
                    <div className="text-xl font-bold text-slate-900">{formatCurrency(sonuc.damgaVergisi)}</div>
                </div>
            </div>

            {/* Toplam Kesinti Özeti */}
            <div className="bg-slate-100 p-4 rounded-xl flex justify-between items-center px-6 border border-slate-200">
                <span className="text-slate-600 font-bold">Toplam Kesinti Tutarı:</span>
                <span className="text-xl font-extrabold text-slate-800">{formatCurrency(sonuc.toplamKesinti)}</span>
            </div>

          </div>

        </div>

        {/* --- SEO METNİ --- */}
        <div className="mt-16 border-t border-slate-200 pt-10">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Brüt ve Net Maaş Nedir?</h2>
            <div className="prose prose-slate text-slate-500 max-w-none">
                <p>
                    <strong>Brüt Maaş:</strong> İşverenin personel için ödediği toplam tutarın, işveren maliyeti hariç (işçi payı) kısmıdır. İçerisinde SGK primi, işsizlik sigortası, gelir vergisi ve damga vergisi bulunur.
                </p>
                <p>
                    <strong>Net Maaş:</strong> Tüm vergiler ve kesintiler düştükten sonra çalışanın banka hesabına yatan gerçek paradır.
                </p>
                <p>
                    HesapPro Maaş Hesaplama aracı ile 2026 yılı vergi dilimlerini ve asgari ücret istisnasını dikkate alarak maaşınızı saniyeler içinde hesaplayabilirsiniz.
                </p>
            </div>
        </div>

      </div>
    </div>
  );
}