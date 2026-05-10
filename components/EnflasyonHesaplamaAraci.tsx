"use client";

import { useState, useEffect } from "react";
import { getDynamicSeo } from "@/lib/seo";

export async function generateMetadata() {
  return await getDynamicSeo("/enflasyon-hesaplama", {
    title: "Enflasyon Hesaplama - Paranın Değer Kaybı",
    description: "TÜİK verilerine göre enflasyon farkını ve paranın zaman içindeki alım gücü değişimini hesaplayın.",
    keywords: ["enflasyon hesaplama", "kira artış oranı", "tüfe hesaplama", "alım gücü"]
  });
}

export default function EnflasyonHesaplama() {
  // --- STATE'LER ---
  const [tutar, setTutar] = useState<number | "">("");
  const [enflasyonOrani, setEnflasyonOrani] = useState<number | "">(""); // Yıllık %
  const [yil, setYil] = useState<number>(1);
  
  // Sonuç State
  const [sonuc, setSonuc] = useState({
    gelecekTutar: 0, // Aynı alım gücü için gereken para
    alimGucu: 0, // Paranın gelecekteki reel değeri
    erimeTutari: 0,
    erimeYuzdesi: 0,
    hesaplandi: false
  });

  // --- HESAPLAMA MOTORU ---
  useEffect(() => {
    if (typeof tutar === "number" && tutar > 0 && typeof enflasyonOrani === "number") {
      
      // Formül: Gelecek Değer = Mevcut Tutar * (1 + Enflasyon/100)^Yıl
      const oran = enflasyonOrani / 100;
      const carpan = Math.pow(1 + oran, yil);
      
      // 1. Bugünün parasıyla aynı hayat standardı için gelecekte gereken para
      const gelecekMaliyet = tutar * carpan;
      
      // 2. Paranızın gelecekteki gerçek alım gücü (Ters orantı)
      // Bugünkü 100 TL, %100 enflasyonda seneye 50 TL'lik mal alır.
      const reelDeger = tutar / carpan;

      const erime = tutar - reelDeger;
      const erimeYuzde = (erime / tutar) * 100;

      setSonuc({
        gelecekTutar: gelecekMaliyet,
        alimGucu: reelDeger,
        erimeTutari: erime,
        erimeYuzdesi: erimeYuzde,
        hesaplandi: true
      });

    } else {
      setSonuc({ gelecekTutar: 0, alimGucu: 0, erimeTutari: 0, erimeYuzdesi: 0, hesaplandi: false });
    }
  }, [tutar, enflasyonOrani, yil]);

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
            Enflasyon Hesaplama
          </h1>
          <p className="text-slate-500 max-w-2xl mx-auto">
            Paranızın enflasyon karşısındaki değer kaybını ve gelecekteki alım gücünü simüle edin.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* --- SOL TARA: GİRİŞ FORMU (Cols-5) --- */}
          <div className="lg:col-span-5 bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-slate-100">
            
            {/* Mevcut Tutar */}
            <div className="mb-6">
              <label className="block text-sm font-bold text-slate-700 mb-2">Mevcut Tutar</label>
              <div className="relative">
                <input
                  type="number"
                  placeholder="1000"
                  value={tutar}
                  onChange={(e) => setTutar(e.target.value === "" ? "" : parseFloat(e.target.value))}
                  className="w-full pl-4 pr-12 py-4 bg-slate-50 border border-slate-200 rounded-xl text-xl font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-rose-500 transition-all"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">₺</span>
              </div>
            </div>

            {/* Enflasyon Oranı */}
            <div className="mb-6">
              <label className="block text-sm font-bold text-slate-700 mb-2">Tahmini Yıllık Enflasyon (%)</label>
              <div className="relative">
                <input
                  type="number"
                  placeholder="45"
                  value={enflasyonOrani}
                  onChange={(e) => setEnflasyonOrani(e.target.value === "" ? "" : parseFloat(e.target.value))}
                  className="w-full pl-4 pr-12 py-4 bg-slate-50 border border-slate-200 rounded-xl text-xl font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-rose-500 transition-all"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">%</span>
              </div>
              <p className="text-xs text-slate-400 mt-2">* TÜİK veya ENAG verilerine göre bir oran girebilirsiniz.</p>
            </div>

            {/* Süre (Yıl) */}
            <div className="mb-8">
                <label className="block text-sm font-bold text-slate-700 mb-2">Kaç Yıl Sonra?</label>
                <div className="flex items-center gap-4">
                    <input 
                        type="range" 
                        min="1" 
                        max="20" 
                        step="1"
                        value={yil} 
                        onChange={(e) => setYil(parseInt(e.target.value))}
                        className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-rose-600"
                    />
                    <div className="w-16 h-10 flex items-center justify-center bg-rose-50 text-rose-700 font-bold rounded-lg border border-rose-100 flex-shrink-0">
                        {yil} Yıl
                    </div>
                </div>
            </div>

            {/* Hazır Senaryolar */}
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                <h4 className="text-xs font-bold text-slate-500 uppercase mb-2">Hızlı Oran Seçimi</h4>
                <div className="flex gap-2 flex-wrap">
                    <button onClick={() => setEnflasyonOrani(20)} className="px-3 py-1 bg-white border border-slate-200 rounded-lg text-sm hover:border-rose-400 hover:text-rose-600 font-medium">%20 (İyimser)</button>
                    <button onClick={() => setEnflasyonOrani(45)} className="px-3 py-1 bg-white border border-slate-200 rounded-lg text-sm hover:border-rose-400 hover:text-rose-600 font-medium">%45 (Orta)</button>
                    <button onClick={() => setEnflasyonOrani(80)} className="px-3 py-1 bg-white border border-slate-200 rounded-lg text-sm hover:border-rose-400 hover:text-rose-600 font-medium">%80 (Kötü)</button>
                </div>
            </div>

          </div>

          {/* --- SAĞ TARA: SONUÇ KARTI (Cols-7) --- */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Büyük Sonuç Özeti */}
            <div className={`bg-white p-8 rounded-3xl shadow-xl shadow-slate-200/60 border border-slate-100 relative overflow-hidden transition-all duration-300 ${sonuc.hesaplandi ? 'ring-2 ring-rose-500/10' : ''}`}>
                
                <div className="relative z-10">
                    <h3 className="text-slate-500 font-medium mb-1">Paranızın Gelecekteki Alım Gücü</h3>
                    <div className="text-4xl md:text-5xl font-extrabold text-rose-600 tracking-tight flex items-center gap-2">
                        {formatCurrency(sonuc.alimGucu)}
                        <i className="fa-solid fa-arrow-trend-down text-2xl opacity-50"></i>
                    </div>
                    <p className="text-slate-400 text-sm mt-2">
                        Bugünkü {tutar ? formatCurrency(tutar as number) : "0 ₺"}, {yil} yıl sonra %{enflasyonOrani} enflasyonla bu kadar mal alabilecek.
                    </p>

                    {/* Görsel Bar */}
                    <div className="mt-8 mb-2">
                        <div className="flex justify-between text-xs font-bold text-slate-500 mb-1">
                            <span>Başlangıç Değeri</span>
                            <span>Eriyen Kısım: %{sonuc.erimeYuzdesi.toFixed(1)}</span>
                        </div>
                        <div className="w-full h-4 bg-slate-100 rounded-full overflow-hidden flex">
                            <div className="h-full bg-blue-500" style={{ width: `${100 - sonuc.erimeYuzdesi}%` }}></div>
                            <div className="h-full bg-rose-500" style={{ width: `${sonuc.erimeYuzdesi}%` }}></div>
                        </div>
                        <div className="flex justify-between text-xs mt-1">
                            <span className="text-blue-600 font-bold">Kalan Güç</span>
                            <span className="text-rose-600 font-bold">Kaybolan Güç</span>
                        </div>
                    </div>
                </div>

                {/* Arkaplan Süslemesi */}
                <div className="absolute top-0 right-0 w-48 h-48 bg-rose-50 rounded-full blur-[60px] opacity-60 pointer-events-none -mr-10 -mt-10"></div>
            </div>

            {/* Alternatif Bakış */}
            <div className="bg-slate-900 text-white p-6 rounded-2xl shadow-lg relative overflow-hidden">
                 <div className="relative z-10">
                     <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center">
                            <i className="fa-solid fa-tags text-white"></i>
                        </div>
                        <h4 className="font-bold text-lg">Aynı Standardı Korumak İçin...</h4>
                     </div>
                     <p className="text-slate-300 text-sm mb-2">
                        Bugün {tutar ? formatCurrency(tutar as number) : "..."} harcayarak aldığınız bir ürünü, {yil} yıl sonra alabilmek için cebinizde olması gereken para:
                     </p>
                     <div className="text-3xl font-bold text-white mt-2">
                        {formatCurrency(sonuc.gelecekTutar)}
                     </div>
                 </div>
                 {/* Dekor */}
                 <div className="absolute bottom-0 right-0 w-32 h-32 bg-blue-600 rounded-full blur-[60px] opacity-30 pointer-events-none"></div>
            </div>

          </div>

        </div>

        {/* --- SEO METNİ --- */}
        <div className="mt-16 border-t border-slate-200 pt-10">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Enflasyon (TÜFE) Nedir? Param Neden Eriyor?</h2>
            <div className="prose prose-slate text-slate-500 max-w-none">
                <p>
                    <strong>Enflasyon:</strong> Fiyatlar genel düzeyinin sürekli ve hissedilir artışını ifade eder. Enflasyonun olduğu bir ortamda paranızın "Alım Gücü" düşer. Yani 100 TL ile bugün marketten aldığınız sepeti, seneye aynı parayla dolduramazsınız.
                </p>
                <p>
                    <strong>TÜFE (Tüketici Fiyat Endeksi):</strong> Tipik bir tüketicinin satın aldığı belirli bir ürün ve hizmet sepetinin maliyetindeki değişimi ölçer. Türkiye'de resmi enflasyon verileri TÜİK tarafından açıklanır.
                </p>
                <p>
                    HesapPro Enflasyon Aracı, bileşik faiz mantığının tersini (paranın zaman değeri) kullanarak, enflasyon karşısında paranızın ne kadar değer kaybedeceğini matematiksel olarak simüle eder.
                </p>
            </div>
        </div>

      </div>
    </div>
  );
}