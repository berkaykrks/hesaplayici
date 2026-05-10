"use client";

import { useState, useEffect } from "react";
import { getDynamicSeo } from "@/lib/seo";

export async function generateMetadata() {
  return await getDynamicSeo("/kalori-hesaplama", {
    title: "Günlük Kalori İhtiyacı Hesaplama - Kilo Verme/Alma",
    description: "Bazal metabolizma hızı ve aktivite düzeyinize göre günlük almanız gereken kaloriyi hesaplayın.",
    keywords: ["kalori hesaplama", "günlük kalori", "bazal metabolizma", "diyet hesaplama"]
  });
}

export default function KaloriHesaplama() {
  // --- STATE'LER ---
  const [cinsiyet, setCinsiyet] = useState<"kadin" | "erkek">("kadin");
  const [kilo, setKilo] = useState<number | "">("");
  const [boy, setBoy] = useState<number | "">("");
  const [yas, setYas] = useState<number | "">("");
  const [aktivite, setAktivite] = useState<number>(1.2); // Varsayılan: Hareketsiz

  // Sonuç State
  const [sonuc, setSonuc] = useState({
    bmr: 0, // Bazal Metabolizma Hızı
    tdee: 0, // Günlük Toplam Enerji Harcamasi
    kiloVerme: 0,
    kiloAlma: 0,
    hesaplandi: false
  });

  // --- AKTİVİTE SEVİYELERİ ---
  const aktiviteSeviyeleri = [
    { deger: 1.2, etiket: "Hareketsiz", aciklama: "Masa başı iş, spor yok" },
    { deger: 1.375, etiket: "Az Hareketli", aciklama: "Hafif egzersiz (1-3 gün/hafta)" },
    { deger: 1.55, etiket: "Orta Hareketli", aciklama: "Orta egzersiz (3-5 gün/hafta)" },
    { deger: 1.725, etiket: "Çok Hareketli", aciklama: "Ağır egzersiz (6-7 gün/hafta)" },
    { deger: 1.9, etiket: "Sporcu", aciklama: "Çok ağır idman veya fiziksel iş" },
  ];

  // --- HESAPLAMA MOTORU (Harris-Benedict Denklemi) ---
  const hesapla = () => {
    if (typeof kilo !== "number" || typeof boy !== "number" || typeof yas !== "number") return;

    let bazalMetabolizma = 0;

    if (cinsiyet === "erkek") {
      // Erkek BMR = 88.362 + (13.397 x kg) + (4.799 x cm) - (5.677 x yaş)
      bazalMetabolizma = 88.362 + (13.397 * kilo) + (4.799 * boy) - (5.677 * yas);
    } else {
      // Kadın BMR = 447.593 + (9.247 x kg) + (3.098 x cm) - (4.330 x yaş)
      bazalMetabolizma = 447.593 + (9.247 * kilo) + (3.098 * boy) - (4.330 * yas);
    }

    const gunlukIhtiyac = bazalMetabolizma * aktivite;

    setSonuc({
      bmr: Math.round(bazalMetabolizma),
      tdee: Math.round(gunlukIhtiyac),
      kiloVerme: Math.round(gunlukIhtiyac - 500), // Sağlıklı kilo verme (-500 cal)
      kiloAlma: Math.round(gunlukIhtiyac + 500),  // Sağlıklı kilo alma (+500 cal)
      hesaplandi: true
    });
  };

  return (
    <div className="min-h-screen bg-orange-50/50 pt-32 pb-12 px-4">
      <div className="max-w-6xl mx-auto">
        
        {/* Başlık */}
        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-2">
            Günlük Kalori İhtiyacı
          </h1>
          <p className="text-slate-500 max-w-2xl mx-auto">
            Kilo vermek, almak veya formunuzu korumak için günde kaç kalori tüketmeniz gerektiğini bilimsel formülle hesaplayın.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* --- SOL TARA: GİRİŞ FORMU (Cols-5) --- */}
          <div className="lg:col-span-5 bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-orange-100">
            
            {/* Cinsiyet */}
            <div className="mb-6">
              <label className="block text-sm font-bold text-slate-700 mb-2">Cinsiyet</label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => setCinsiyet("kadin")}
                  className={`py-3 rounded-xl font-bold transition-all flex items-center justify-center gap-2 ${cinsiyet === "kadin" ? "bg-rose-50 text-rose-600 ring-2 ring-rose-500" : "bg-slate-50 text-slate-500 hover:bg-slate-100"}`}
                >
                  <i className="fa-solid fa-venus"></i> Kadın
                </button>
                <button
                  onClick={() => setCinsiyet("erkek")}
                  className={`py-3 rounded-xl font-bold transition-all flex items-center justify-center gap-2 ${cinsiyet === "erkek" ? "bg-blue-50 text-blue-600 ring-2 ring-blue-500" : "bg-slate-50 text-slate-500 hover:bg-slate-100"}`}
                >
                  <i className="fa-solid fa-mars"></i> Erkek
                </button>
              </div>
            </div>

            {/* Boy, Kilo, Yaş */}
            <div className="grid grid-cols-3 gap-3 mb-6">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-2">Boy (cm)</label>
                <input
                  type="number"
                  placeholder="170"
                  value={boy}
                  onChange={(e) => setBoy(e.target.value === "" ? "" : parseFloat(e.target.value))}
                  className="w-full px-3 py-3 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-2">Kilo (kg)</label>
                <input
                  type="number"
                  placeholder="70"
                  value={kilo}
                  onChange={(e) => setKilo(e.target.value === "" ? "" : parseFloat(e.target.value))}
                  className="w-full px-3 py-3 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-2">Yaş</label>
                <input
                  type="number"
                  placeholder="25"
                  value={yas}
                  onChange={(e) => setYas(e.target.value === "" ? "" : parseFloat(e.target.value))}
                  className="w-full px-3 py-3 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>
            </div>

            {/* Aktivite Seviyesi */}
            <div className="mb-8">
                <label className="block text-sm font-bold text-slate-700 mb-2">Aktivite Düzeyi</label>
                <div className="space-y-2">
                    {aktiviteSeviyeleri.map((item) => (
                        <button
                            key={item.deger}
                            onClick={() => setAktivite(item.deger)}
                            className={`w-full text-left px-4 py-3 rounded-xl border transition-all flex justify-between items-center ${aktivite === item.deger ? "bg-orange-50 border-orange-500 text-orange-700 ring-1 ring-orange-500" : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"}`}
                        >
                            <span className="font-bold text-sm">{item.etiket}</span>
                            <span className="text-xs opacity-70">{item.aciklama}</span>
                        </button>
                    ))}
                </div>
            </div>

            <button
                onClick={hesapla}
                className="w-full py-4 bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-xl shadow-lg shadow-orange-500/30 transition-all active:scale-95 flex items-center justify-center gap-2"
            >
                <i className="fa-solid fa-calculator"></i> HESAPLA
            </button>

          </div>

          {/* --- SAĞ TARA: SONUÇ KARTI (Cols-7) --- */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Büyük Sonuç Özeti */}
            <div className={`bg-white rounded-3xl shadow-xl shadow-orange-100 border border-orange-100 overflow-hidden transition-all duration-500 ${sonuc.hesaplandi ? 'opacity-100 translate-y-0' : 'opacity-50 translate-y-4'}`}>
                
                <div className="bg-gradient-to-r from-orange-500 to-amber-500 p-8 text-white relative">
                    <div className="relative z-10">
                        <h3 className="text-orange-100 font-bold text-xs uppercase tracking-wider mb-2">Günlük Kalori İhtiyacınız (TDEE)</h3>
                        <div className="flex items-baseline gap-2">
                            <span className="text-6xl font-extrabold tracking-tight">{sonuc.hesaplandi ? sonuc.tdee : 0}</span>
                            <span className="text-xl font-medium opacity-80">kcal / gün</span>
                        </div>
                        <p className="text-sm text-orange-50 mt-2 opacity-90 max-w-sm">
                            Mevcut kilonuzu korumak için almanız gereken günlük enerji miktarıdır.
                        </p>
                    </div>
                    {/* Arkaplan İkonu */}
                    <div className="absolute right-0 bottom-0 text-9xl opacity-10 transform translate-x-4 translate-y-4">
                        🔥
                    </div>
                </div>

                <div className="p-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        
                        {/* Kilo Verme */}
                        <div className="bg-emerald-50 p-4 rounded-2xl border border-emerald-100 text-center group hover:bg-emerald-100 transition-colors">
                            <div className="w-10 h-10 mx-auto bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                                <i className="fa-solid fa-weight-scale"></i>
                            </div>
                            <div className="text-xs font-bold text-emerald-600 uppercase mb-1">Kilo Vermek İçin</div>
                            <div className="text-2xl font-extrabold text-slate-800">{sonuc.hesaplandi ? sonuc.kiloVerme : 0}</div>
                            <div className="text-[10px] text-slate-400">kcal / gün</div>
                        </div>

                        {/* Kilo Koruma (Ortada zaten yazıyor ama tekrar özet) */}
                        <div className="bg-blue-50 p-4 rounded-2xl border border-blue-100 text-center group hover:bg-blue-100 transition-colors">
                            <div className="w-10 h-10 mx-auto bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                                <i className="fa-solid fa-check"></i>
                            </div>
                            <div className="text-xs font-bold text-blue-600 uppercase mb-1">Korumak İçin</div>
                            <div className="text-2xl font-extrabold text-slate-800">{sonuc.hesaplandi ? sonuc.tdee : 0}</div>
                            <div className="text-[10px] text-slate-400">kcal / gün</div>
                        </div>

                        {/* Kilo Alma */}
                        <div className="bg-rose-50 p-4 rounded-2xl border border-rose-100 text-center group hover:bg-rose-100 transition-colors">
                            <div className="w-10 h-10 mx-auto bg-rose-100 text-rose-600 rounded-full flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                                <i className="fa-solid fa-burger"></i>
                            </div>
                            <div className="text-xs font-bold text-rose-600 uppercase mb-1">Kilo Almak İçin</div>
                            <div className="text-2xl font-extrabold text-slate-800">{sonuc.hesaplandi ? sonuc.kiloAlma : 0}</div>
                            <div className="text-[10px] text-slate-400">kcal / gün</div>
                        </div>

                    </div>
                    
                    {/* BMR Bilgisi */}
                    <div className="mt-6 pt-6 border-t border-slate-100 text-center">
                        <span className="text-slate-500 text-sm">
                            <strong>Bazal Metabolizma Hızınız (BMR):</strong> {sonuc.hesaplandi ? sonuc.bmr : 0} kcal
                        </span>
                        <p className="text-xs text-slate-400 mt-1">
                            (Hiç hareket etmeden yatakta yatsanız bile vücudunuzun yaktığı enerji)
                        </p>
                    </div>

                </div>
            </div>

            {/* Bilgi Kartı */}
            <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100">
                <h4 className="font-bold text-slate-900 mb-3">Kalori Dengesi Hakkında</h4>
                <p className="text-sm text-slate-500 leading-relaxed">
                    1 kilogram vücut yağı yaklaşık <strong>7000 kaloriye</strong> eşittir. Bu nedenle, günlük ihtiyacınızdan 500 kalori az alarak (kalori açığı oluşturarak), haftada yaklaşık 0.5 kg sağlıklı bir şekilde verebilirsiniz.
                </p>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}