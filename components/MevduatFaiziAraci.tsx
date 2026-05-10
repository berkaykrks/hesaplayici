"use client";

import { useState, useEffect } from "react";
import { getDynamicSeo } from "@/lib/seo";

export async function generateMetadata() {
  return await getDynamicSeo("/mevduat-faizi", {
    title: "Mevduat Faizi Hesaplama - 32 Günlük En Yüksek Faiz",
    description: "Bankaların güncel mevduat faiz oranlarını karşılaştırın. Paranızı vadeli hesapta değerlendirerek ne kadar kazanacağınızı hesaplayın.",
    keywords: ["mevduat faizi", "faiz hesaplama", "vadeli hesap", "32 günlük faiz"]
  });
}
export default function MevduatFaizi() {
  // --- STATE'LER ---
  const [anaPara, setAnaPara] = useState<number | "">("");
  const [faizOrani, setFaizOrani] = useState<number | "">(""); // Yıllık Faiz
  const [vadeGun, setVadeGun] = useState<number>(32); // Varsayılan 32 Gün (Standart)
  const [stopajOrani, setStopajOrani] = useState<number>(7.5); // Güncel Stopaj (Değişebilir)

  // Sonuç State'i
  const [sonuc, setSonuc] = useState({
    brutGetiri: 0,
    netGetiri: 0,
    stopajTutari: 0,
    toplamBakiye: 0,
  });

  // Vadeye göre Stopaj Ayarı (Otomatik Simülasyon)
  useEffect(() => {
    // Türkiye'de vade uzadıkça stopaj düşer (Genel Kural)
    // Bu sadece bir varsayılan ayardır, kullanıcı değiştirebilir.
    if (vadeGun < 180) setStopajOrani(7.5);
    else if (vadeGun < 365) setStopajOrani(5);
    else setStopajOrani(2.5);
  }, [vadeGun]);

  // --- HESAPLAMA MOTORU ---
  useEffect(() => {
    if (typeof anaPara === "number" && anaPara > 0 && typeof faizOrani === "number" && faizOrani > 0 && vadeGun > 0) {
      
      // Mevduat Faizi Formülü (Günlük):
      // (AnaPara * FaizOranı * VadeGün) / 36500
      
      const brutKazanc = (anaPara * faizOrani * vadeGun) / 36500;
      const kesinti = brutKazanc * (stopajOrani / 100);
      const netKazanc = brutKazanc - kesinti;

      setSonuc({
        brutGetiri: brutKazanc,
        stopajTutari: kesinti,
        netGetiri: netKazanc,
        toplamBakiye: anaPara + netKazanc,
      });
    } else {
      setSonuc({ brutGetiri: 0, netGetiri: 0, stopajTutari: 0, toplamBakiye: 0 });
    }
  }, [anaPara, faizOrani, vadeGun, stopajOrani]);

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
            Mevduat Faizi Hesaplama
          </h1>
          <p className="text-slate-500 max-w-2xl mx-auto">
            Bankaların güncel faiz oranlarıyla paranızın vade sonunda ne kadar getiri sağlayacağını net olarak hesaplayın.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* --- SOL TARA: GİRİŞ FORMU (Cols-5) --- */}
          <div className="lg:col-span-5 bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-slate-100">
            
            {/* Tutar Girişi */}
            <div className="mb-6">
              <label className="block text-sm font-bold text-slate-700 mb-2">Yatırılacak Tutar</label>
              <div className="relative group">
                <input
                  type="number"
                  placeholder="0.00"
                  value={anaPara}
                  onChange={(e) => setAnaPara(e.target.value === "" ? "" : parseFloat(e.target.value))}
                  className="w-full pl-4 pr-12 py-4 bg-slate-50 border border-slate-200 rounded-xl text-xl font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">₺</span>
              </div>
            </div>

            {/* Faiz Oranı */}
            <div className="mb-6">
              <label className="block text-sm font-bold text-slate-700 mb-2">Yıllık Faiz Oranı</label>
              <div className="relative">
                <input
                  type="number"
                  placeholder="45.00"
                  value={faizOrani}
                  onChange={(e) => setFaizOrani(e.target.value === "" ? "" : parseFloat(e.target.value))}
                  className="w-full pl-4 pr-12 py-4 bg-slate-50 border border-slate-200 rounded-xl text-xl font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">%</span>
              </div>
              <p className="text-xs text-slate-400 mt-2">* Bankanızın sunduğu yıllık brüt faiz oranı.</p>
            </div>

            {/* Vade Günü */}
            <div className="mb-6">
              <label className="block text-sm font-bold text-slate-700 mb-2">Vade (Gün)</label>
              <div className="relative mb-3">
                <input
                  type="number"
                  value={vadeGun}
                  onChange={(e) => setVadeGun(parseFloat(e.target.value))}
                  className="w-full pl-4 pr-12 py-3 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-xs uppercase">GÜN</span>
              </div>
              
              {/* Hızlı Vade Butonları */}
              <div className="flex gap-2 flex-wrap">
                {[32, 46, 92, 181, 365].map((gun) => (
                    <button
                        key={gun}
                        onClick={() => setVadeGun(gun)}
                        className={`px-3 py-2 rounded-lg text-xs font-bold border transition-all ${vadeGun === gun ? "bg-slate-800 text-white border-slate-800" : "bg-white text-slate-500 border-slate-200 hover:bg-slate-100"}`}
                    >
                        {gun} Gün
                    </button>
                ))}
              </div>
            </div>

            {/* Stopaj Oranı (Gelişmiş Ayar) */}
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                <div className="flex justify-between items-center mb-2">
                    <label className="text-sm font-bold text-slate-600">Stopaj (Vergi) Kesintisi</label>
                    <span className="text-xs font-bold bg-white px-2 py-1 rounded border border-slate-200 text-slate-500">%{stopajOrani}</span>
                </div>
                <input 
                    type="range" 
                    min="0" 
                    max="30" 
                    step="0.5"
                    value={stopajOrani} 
                    onChange={(e) => setStopajOrani(parseFloat(e.target.value))}
                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                />
                <p className="text-[10px] text-slate-400 mt-1 text-right">Otomatik: Vade uzadıkça oran düşer.</p>
            </div>

          </div>

          {/* --- SAĞ TARA: SONUÇ KARTI (Cols-7) --- */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Büyük Sonuç Kartı */}
            <div className="bg-white p-8 rounded-3xl shadow-xl shadow-slate-200/60 border border-slate-100 relative overflow-hidden">
                <div className="relative z-10">
                    <h3 className="text-slate-500 font-medium mb-8 flex items-center gap-2">
                        <i className="fa-solid fa-chart-line text-blue-600"></i>
                        Vade Sonu Net Kazanç
                    </h3>

                    <div className="flex items-baseline gap-2 mb-2">
                        <span className="text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900">
                            {formatCurrency(sonuc.netGetiri).replace("₺", "").trim()}
                        </span>
                        <span className="text-2xl text-blue-600 font-bold">₺</span>
                    </div>
                    
                    <div className="mt-8 pt-6 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div>
                            <span className="block text-xs text-slate-400 uppercase tracking-wider mb-1">Vade Sonu Toplam Para</span>
                            <span className="text-2xl font-bold text-slate-800">{formatCurrency(sonuc.toplamBakiye)}</span>
                        </div>
                        <div>
                            <span className="block text-xs text-slate-400 uppercase tracking-wider mb-1">Vergi (Stopaj)</span>
                            <span className="text-xl font-bold text-rose-500">-{formatCurrency(sonuc.stopajTutari)}</span>
                        </div>
                    </div>
                </div>

                {/* Arkaplan Deseni */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-blue-50 rounded-full blur-[60px] opacity-60 -mr-16 -mt-16 pointer-events-none"></div>
            </div>

            {/* Simülasyon Bilgisi */}
            <div className="bg-blue-600 text-white p-6 rounded-2xl shadow-lg shadow-blue-600/20 flex items-start gap-4">
                <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <i className="fa-solid fa-lightbulb text-white"></i>
                </div>
                <div>
                    <h4 className="font-bold text-lg mb-1">Yatırım İpucu</h4>
                    <p className="text-blue-100 text-sm leading-relaxed">
                        Paranızı {vadeGun} gün yerine, faizin bileşik etkisinden yararlanmak için 32 günlük vadeler halinde yenilerseniz yıllık getirinizi artırabilirsiniz.
                    </p>
                </div>
            </div>

          </div>

        </div>

        {/* --- SEO METNİ --- */}
        <div className="mt-16 border-t border-slate-200 pt-10">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Mevduat Faizi Nasıl Hesaplanır?</h2>
            <div className="prose prose-slate text-slate-500 max-w-none">
                <p>
                    Vadeli mevduat hesabı, paranızın belirli bir süre bankada kalması karşılığında faiz getirisi elde etmenizi sağlar. Türkiye'de faiz hesaplaması genellikle şu formülle yapılır:
                </p>
                <div className="bg-slate-100 p-4 rounded-lg font-mono text-sm text-slate-700 my-4">
                    (Ana Para x Faiz Oranı x Vade Günü) / 36500
                </div>
                <p>
                    <strong>Stopaj Nedir?</strong> Elde edilen brüt faiz gelirinden devlet tarafından kesilen gelir vergisidir. Vade süresi uzadıkça (örneğin 6 aydan uzun vadelerde) stopaj oranı düşebilir, bu da net kazancınızı artırır.
                </p>
            </div>
        </div>

      </div>
    </div>
  );
}