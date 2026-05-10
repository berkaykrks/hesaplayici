"use client";

import { useState, useEffect } from "react";
import { getDynamicSeo } from "@/lib/seo";

export async function generateMetadata() {
  return await getDynamicSeo("/sigara-maliyeti", {
    title: "Sigara Bırakma ve Maliyet Hesaplama",
    description: "Sigarayı bırakarak ne kadar tasarruf edebileceğinizi hesaplayın. Cebinize ve sağlığınıza olan maliyeti görün.",
    keywords: ["sigara maliyeti", "sigara bırakma", "tasarruf hesaplama"]
  });
}

export default function SigaraMaliyeti() {
  // --- STATE'LER ---
  const [fiyat, setFiyat] = useState<number | "">(""); // Paket Fiyatı
  const [adet, setAdet] = useState<number>(1); // Günde kaç paket

  // Sonuç State
  const [sonuc, setSonuc] = useState({
    gunluk: 0,
    aylik: 0,
    yillik: 0,
    besYil: 0,
    onYil: 0,
    altinKarsiligi: 0, // Kaç gram altın eder?
    hesaplandi: false
  });

  // --- HESAPLAMA MOTORU ---
  useEffect(() => {
    if (typeof fiyat === "number" && fiyat > 0 && adet > 0) {
      
      const gunlukMaliyet = fiyat * adet;
      const aylikMaliyet = gunlukMaliyet * 30;
      const yillikMaliyet = gunlukMaliyet * 365;
      
      // Enflasyon hesabı katmadan düz mantık (Bugünkü parayla)
      const besYil = yillikMaliyet * 5;
      const onYil = yillikMaliyet * 10;

      // 1 Gram Altın ~3000 TL (Tahmini Ortalama)
      const altinGram = Math.floor(yillikMaliyet / 3000);

      setSonuc({
        gunluk: gunlukMaliyet,
        aylik: aylikMaliyet,
        yillik: yillikMaliyet,
        besYil: besYil,
        onYil: onYil,
        altinKarsiligi: altinGram,
        hesaplandi: true
      });

    } else {
      setSonuc({ gunluk: 0, aylik: 0, yillik: 0, besYil: 0, onYil: 0, altinKarsiligi: 0, hesaplandi: false });
    }
  }, [fiyat, adet]);

  // Para Formatı
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("tr-TR", {
      style: "currency",
      currency: "TRY",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  return (
    <div className="min-h-screen bg-slate-50 pt-32 pb-12 px-4">
      <div className="max-w-6xl mx-auto">
        
        {/* Başlık */}
        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-2">
            Sigara Maliyeti Hesaplama
          </h1>
          <p className="text-slate-500 max-w-2xl mx-auto">
            Sigaraya harcadığınız parayı hesaplayın, biriktirseydiniz neler alabileceğinizi görün ve bırakmak için bir nedeniniz olsun.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* --- SOL TARA: GİRİŞ FORMU (Cols-5) --- */}
          <div className="lg:col-span-5 bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-slate-100">
            
            {/* Paket Fiyatı */}
            <div className="mb-6">
              <label className="block text-sm font-bold text-slate-700 mb-2">Paket Fiyatı</label>
              <div className="relative">
                <input
                  type="number"
                  placeholder="70"
                  value={fiyat}
                  onChange={(e) => setFiyat(e.target.value === "" ? "" : parseFloat(e.target.value))}
                  className="w-full pl-4 pr-12 py-4 bg-slate-50 border border-slate-200 rounded-xl text-xl font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-red-500 transition-all"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">₺</span>
              </div>
            </div>

            {/* Günlük Adet */}
            <div className="mb-8">
                <label className="block text-sm font-bold text-slate-700 mb-2">Günde Kaç Paket?</label>
                <div className="flex items-center gap-4">
                    <input 
                        type="range" 
                        min="0.5" 
                        max="5" 
                        step="0.5"
                        value={adet} 
                        onChange={(e) => setAdet(parseFloat(e.target.value))}
                        className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-red-600"
                    />
                    <div className="w-20 h-10 flex items-center justify-center bg-red-50 text-red-700 font-bold rounded-lg border border-red-100 flex-shrink-0 text-sm">
                        {adet} Paket
                    </div>
                </div>
                <div className="flex justify-between text-xs text-slate-400 mt-2 px-1">
                    <span>Yarım</span>
                    <span>1</span>
                    <span>2</span>
                    <span>3</span>
                    <span>5+</span>
                </div>
            </div>

            {/* Motivasyon Kutusu */}
            <div className="bg-emerald-50 p-5 rounded-2xl border border-emerald-100 flex gap-4">
                <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 text-2xl flex-shrink-0">
                    <i className="fa-solid fa-lungs"></i>
                </div>
                <div>
                    <h4 className="font-bold text-emerald-800 text-sm mb-1">Sağlık Kazancı</h4>
                    <p className="text-xs text-emerald-700/80 leading-relaxed">
                        Sigarayı bıraktıktan sadece 20 dakika sonra kan basıncınız ve nabzınız normale döner. 1 yıl sonra kalp krizi riski yarı yarıya azalır.
                    </p>
                </div>
            </div>

          </div>

          {/* --- SAĞ TARA: SONUÇ KARTI (Cols-7) --- */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Büyük Sonuç Özeti */}
            <div className={`bg-white p-8 rounded-3xl shadow-xl shadow-slate-200/60 border border-slate-100 relative overflow-hidden transition-all duration-300 ${sonuc.hesaplandi ? 'ring-2 ring-red-500/10' : ''}`}>
                
                <div className="relative z-10 flex flex-col md:flex-row gap-8">
                    <div className="flex-1">
                        <h3 className="text-slate-400 font-bold text-xs uppercase tracking-wider mb-2">Yıllık Duman Olan Para</h3>
                        <div className="flex items-center gap-2">
                            <span className="text-5xl font-extrabold text-slate-900 tracking-tight">
                                {formatCurrency(sonuc.yillik).replace("₺", "").trim()}
                            </span>
                            <span className="text-2xl font-bold text-red-500">₺</span>
                        </div>
                        <p className="text-slate-400 text-sm mt-2">
                            Her yıl tam <strong className="text-slate-700">{sonuc.aylik > 0 ? (sonuc.yillik / 28000).toFixed(1) : 0} asgari ücreti</strong> yakıyorsunuz.
                        </p>
                    </div>

                    {/* Altın Karşılığı */}
                    {sonuc.hesaplandi && (
                        <div className="bg-yellow-50 p-4 rounded-2xl border border-yellow-100 flex flex-col items-center justify-center min-w-[140px]">
                            <div className="text-3xl mb-1">🥇</div>
                            <div className="text-2xl font-black text-yellow-700">{sonuc.altinKarsiligi} Gr</div>
                            <div className="text-[10px] font-bold text-yellow-600 uppercase">Yıllık Altın</div>
                        </div>
                    )}
                </div>

                {/* Arkaplan İkonu */}
                <div className="absolute -right-6 -bottom-6 text-9xl text-slate-100 opacity-50 transform rotate-12">
                    💸
                </div>
            </div>

            {/* Gelecek Projeksiyonu & Satın Alma Gücü */}
            {sonuc.hesaplandi && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    
                    {/* 5 Yıl */}
                    <div className="bg-slate-900 text-white p-6 rounded-2xl shadow-lg relative overflow-hidden group">
                        <div className="relative z-10">
                            <div className="text-slate-400 text-xs font-bold uppercase mb-1">5 Yılda Biriken</div>
                            <div className="text-3xl font-bold text-emerald-400 mb-4">{formatCurrency(sonuc.besYil)}</div>
                            
                            <div className="flex items-center gap-3 bg-white/10 p-3 rounded-xl backdrop-blur-sm">
                                <i className="fa-solid fa-car-side text-2xl"></i>
                                <div className="text-xs leading-tight">
                                    Bu parayla temiz ikinci el bir <strong>araba</strong> peşinatı verilebilir.
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* 10 Yıl */}
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 relative overflow-hidden">
                        <div className="relative z-10">
                            <div className="text-slate-400 text-xs font-bold uppercase mb-1">10 Yılda Biriken</div>
                            <div className="text-3xl font-bold text-slate-900 mb-4">{formatCurrency(sonuc.onYil)}</div>
                            
                            <div className="flex items-center gap-3 bg-slate-50 p-3 rounded-xl">
                                <i className="fa-solid fa-house-chimney text-2xl text-blue-500"></i>
                                <div className="text-xs leading-tight text-slate-600">
                                    Küçük bir <strong>ev yatırımı</strong> veya lüks bir araba için ciddi bir sermaye.
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            )}

            {/* Zaman Çizelgesi (Timeline) */}
            <div className="bg-white rounded-2xl border border-slate-100 p-6">
                <h4 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                    <i className="fa-solid fa-clock-rotate-left text-red-500"></i> Harcama Zaman Çizelgesi
                </h4>
                <div className="space-y-4">
                    <div className="flex justify-between items-center border-b border-slate-50 pb-2">
                        <span className="text-sm text-slate-500">Haftalık Harcama</span>
                        <span className="font-bold text-slate-800">{formatCurrency(sonuc.gunluk * 7)}</span>
                    </div>
                    <div className="flex justify-between items-center border-b border-slate-50 pb-2">
                        <span className="text-sm text-slate-500">Aylık Harcama</span>
                        <span className="font-bold text-slate-800">{formatCurrency(sonuc.aylik)}</span>
                    </div>
                    <div className="flex justify-between items-center">
                        <span className="text-sm text-slate-500">3 Yıllık Harcama</span>
                        <span className="font-bold text-slate-800">{formatCurrency(sonuc.yillik * 3)}</span>
                    </div>
                </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}