"use client";

import { useState } from "react";
import { getDynamicSeo } from "@/lib/seo";

export async function generateMetadata() {
  return await getDynamicSeo("/su-ihtiyaci", {
    title: "Günlük Su İhtiyacı Hesaplama - Ne Kadar Su İçmeliyim?",
    description: "Kilonuza göre günde kaç litre su içmeniz gerektiğini hesaplayın. Sağlıklı yaşam için sıvı takibi.",
    keywords: ["su ihtiyacı", "su hesaplama", "günlük su tüketimi"]
  });
}

export default function SuIhtiyaci() {
  // --- STATE'LER ---
  const [kilo, setKilo] = useState<number | "">("");
  const [aktivite, setAktivite] = useState<"dusuk" | "orta" | "yuksek">("dusuk");
  
  // Sonuç State
  const [sonuc, setSonuc] = useState({
    litre: 0,
    bardak: 0, // 200ml standart bardak
    sise: 0,   // 500ml pet şişe
    hesaplandi: false
  });

  // --- HESAPLAMA MOTORU ---
  const hesapla = () => {
    if (typeof kilo !== "number" || kilo <= 0) return;

    // Temel Formül: Kilo * 33ml (Dünya Sağlık Örgütü genel yaklaşımı)
    let suMiktariMl = kilo * 33;

    // Aktiviteye göre ekleme
    if (aktivite === "orta") {
        suMiktariMl += 350; // Hafif spor
    } else if (aktivite === "yuksek") {
        suMiktariMl += 700; // Ağır spor / terleme
    }

    const litre = suMiktariMl / 1000;
    const bardakSayisi = Math.ceil(suMiktariMl / 200); // 200ml bardak
    const siseSayisi = (litre / 0.5).toFixed(1); // 0.5L şişe

    setSonuc({
        litre: parseFloat(litre.toFixed(2)),
        bardak: bardakSayisi,
        sise: parseFloat(siseSayisi),
        hesaplandi: true
    });
  };

  return (
    <div className="min-h-screen bg-cyan-50/50 pt-32 pb-12 px-4">
      <div className="max-w-5xl mx-auto">
        
        {/* Başlık */}
        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-2">
            Günlük Su İhtiyacı
          </h1>
          <p className="text-slate-500 max-w-2xl mx-auto">
            Vücudunuzun nem dengesini korumak ve sağlıklı kalmak için günde ne kadar su tüketmeniz gerektiğini öğrenin.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* --- SOL TARA: GİRİŞ FORMU (Cols-5) --- */}
          <div className="lg:col-span-5 bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-cyan-100">
            
            {/* Kilo Girişi */}
            <div className="mb-6">
              <label className="block text-sm font-bold text-slate-700 mb-2">Kilonuz (kg)</label>
              <div className="relative">
                <input
                  type="number"
                  placeholder="70"
                  value={kilo}
                  onChange={(e) => setKilo(e.target.value === "" ? "" : parseFloat(e.target.value))}
                  className="w-full pl-4 pr-12 py-4 bg-cyan-50/30 border border-cyan-200 rounded-xl text-xl font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-all"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-xs">KG</span>
              </div>
            </div>

            {/* Aktivite Düzeyi */}
            <div className="mb-8">
              <label className="block text-sm font-bold text-slate-700 mb-3">Günlük Hareket Durumu</label>
              <div className="space-y-3">
                <button
                    onClick={() => setAktivite("dusuk")}
                    className={`w-full flex items-center p-3 rounded-xl border transition-all ${aktivite === "dusuk" ? "bg-cyan-100 border-cyan-400 text-cyan-800 ring-1 ring-cyan-400" : "bg-white border-slate-200 hover:bg-slate-50"}`}
                >
                    <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-lg shadow-sm mr-3">🛋️</div>
                    <div className="text-left">
                        <div className="font-bold text-sm">Az Hareketli</div>
                        <div className="text-xs opacity-70">Masa başı iş, spor yok</div>
                    </div>
                </button>

                <button
                    onClick={() => setAktivite("orta")}
                    className={`w-full flex items-center p-3 rounded-xl border transition-all ${aktivite === "orta" ? "bg-cyan-100 border-cyan-400 text-cyan-800 ring-1 ring-cyan-400" : "bg-white border-slate-200 hover:bg-slate-50"}`}
                >
                    <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-lg shadow-sm mr-3">🚶</div>
                    <div className="text-left">
                        <div className="font-bold text-sm">Orta Hareketli</div>
                        <div className="text-xs opacity-70">Günlük yürüyüş, hafif egzersiz</div>
                    </div>
                </button>

                <button
                    onClick={() => setAktivite("yuksek")}
                    className={`w-full flex items-center p-3 rounded-xl border transition-all ${aktivite === "yuksek" ? "bg-cyan-100 border-cyan-400 text-cyan-800 ring-1 ring-cyan-400" : "bg-white border-slate-200 hover:bg-slate-50"}`}
                >
                    <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-lg shadow-sm mr-3">🏃</div>
                    <div className="text-left">
                        <div className="font-bold text-sm">Çok Hareketli</div>
                        <div className="text-xs opacity-70">Ağır iş veya yoğun spor</div>
                    </div>
                </button>
              </div>
            </div>

            <button
                onClick={hesapla}
                className="w-full py-4 bg-cyan-500 hover:bg-cyan-600 text-white font-bold rounded-xl shadow-lg shadow-cyan-500/30 transition-all active:scale-95 flex items-center justify-center gap-2"
            >
                <i className="fa-solid fa-droplet"></i> HESAPLA
            </button>

          </div>

          {/* --- SAĞ TARA: SONUÇ KARTI (Cols-7) --- */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Büyük Sonuç Kartı */}
            <div className={`bg-white rounded-3xl shadow-xl shadow-cyan-100 border border-cyan-100 overflow-hidden relative transition-all duration-500 ${sonuc.hesaplandi ? 'opacity-100 translate-y-0' : 'opacity-60 translate-y-4'}`}>
                
                {/* Dalga Efekti (CSS Animasyonlu Süs) */}
                <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-400 via-cyan-400 to-teal-400"></div>

                <div className="p-8 text-center md:text-left">
                    <h3 className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-2">Günlük Hedefiniz</h3>
                    
                    <div className="flex flex-col md:flex-row items-center gap-6">
                        <div className="flex items-baseline gap-2">
                            <span className="text-6xl font-black text-cyan-600 tracking-tight">
                                {sonuc.hesaplandi ? sonuc.litre : "--"}
                            </span>
                            <span className="text-2xl font-bold text-slate-400">Litre</span>
                        </div>
                        
                        {sonuc.hesaplandi && (
                            <div className="flex gap-4">
                                <div className="bg-blue-50 px-4 py-2 rounded-xl border border-blue-100">
                                    <div className="text-lg font-bold text-blue-800">
                                        <i className="fa-solid fa-glass-water mr-2"></i>{sonuc.bardak}
                                    </div>
                                    <div className="text-[10px] text-blue-400 uppercase font-bold">Bardak</div>
                                </div>
                                <div className="bg-teal-50 px-4 py-2 rounded-xl border border-teal-100">
                                    <div className="text-lg font-bold text-teal-800">
                                        <i className="fa-solid fa-bottle-water mr-2"></i>{sonuc.sise}
                                    </div>
                                    <div className="text-[10px] text-teal-400 uppercase font-bold">Şişe (0.5L)</div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* Bardak Görselleştirme (Grid) */}
                {sonuc.hesaplandi && (
                    <div className="bg-cyan-50/30 p-8 border-t border-cyan-100">
                        <p className="text-xs text-slate-400 font-bold mb-4 uppercase text-center md:text-left">Görsel Hedefiniz (200ml Bardaklar)</p>
                        <div className="flex flex-wrap justify-center md:justify-start gap-3">
                            {Array.from({ length: sonuc.bardak }).map((_, i) => (
                                <div key={i} className="w-8 h-10 bg-cyan-200 rounded-b-lg border-x-2 border-b-2 border-cyan-400/30 relative overflow-hidden group hover:scale-110 transition-transform cursor-pointer" title={`${i+1}. Bardak`}>
                                    <div className="absolute top-1 left-0 w-full h-full bg-cyan-400 opacity-60 group-hover:opacity-80 transition-opacity"></div>
                                    <div className="absolute top-0 left-0 w-full h-1 bg-white/50"></div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>

            {/* Bilgi Kartı */}
            <div className="bg-blue-600 text-white p-6 rounded-3xl shadow-lg relative overflow-hidden">
                <div className="relative z-10 flex gap-4">
                    <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0 text-2xl">💡</div>
                    <div>
                        <h4 className="font-bold text-lg mb-1">Neden Su İçmeliyim?</h4>
                        <p className="text-blue-100 text-sm leading-relaxed">
                            Vücudumuzun %60'ı sudur. Yeterli su içmek metabolizmayı hızlandırır (%3-5 oranında), cildi güzelleştirir, baş ağrısını önler ve odaklanmayı artırır. Susamayı beklemeden su içmeyi alışkanlık haline getirin.
                        </p>
                    </div>
                </div>
                {/* Arkaplan Damlası */}
                <div className="absolute bottom-0 right-0 text-9xl opacity-10 transform translate-x-6 translate-y-6">💧</div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}