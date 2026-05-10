"use client";

import { useState, useEffect } from "react";
import { getDynamicSeo } from "@/lib/seo";

export async function generateMetadata() {
  return await getDynamicSeo("/ideal-kilo", {
    title: "İdeal Kilo Hesaplama (VKİ) - Vücut Kitle Endeksi",
    description: "Boy ve kilonuza göre vücut kitle indeksinizi hesaplayın. Sağlıklı kilonuzu ve obezite durumunuzu anında öğrenin.",
    keywords: ["ideal kilo hesaplama", "vki hesaplama", "vücut kitle endeksi", "boy kilo endeksi"]
  });
}



export default function IdealKilo() {
  // --- STATE'LER ---
  const [kilo, setKilo] = useState<number | "">("");
  const [boy, setBoy] = useState<number | "">(""); // cm cinsinden
  const [cinsiyet, setCinsiyet] = useState<"kadin" | "erkek">("kadin");

  // Sonuç State
  const [sonuc, setSonuc] = useState({
    vki: 0,
    durum: "",
    renk: "", // Tailwind renk kodu
    idealAlt: 0,
    idealUst: 0,
    fark: 0, // İdeal kilodan fark
    hesaplandi: false
  });

  // --- HESAPLAMA MOTORU ---
  useEffect(() => {
    if (typeof kilo === "number" && kilo > 0 && typeof boy === "number" && boy > 0) {
      
      // 1. VKİ Hesaplama: Kilo (kg) / Boy (m)²
      const boyMetre = boy / 100;
      const vkiDegeri = kilo / (boyMetre * boyMetre);

      // 2. Durum Belirleme
      let durumMetni = "";
      let durumRengi = "";

      if (vkiDegeri < 18.5) {
        durumMetni = "Zayıf";
        durumRengi = "text-yellow-500";
      } else if (vkiDegeri < 25) {
        durumMetni = "Normal (İdeal)";
        durumRengi = "text-emerald-500";
      } else if (vkiDegeri < 30) {
        durumMetni = "Fazla Kilolu";
        durumRengi = "text-orange-500";
      } else if (vkiDegeri < 35) {
        durumMetni = "1. Derece Obez";
        durumRengi = "text-rose-500";
      } else {
        durumMetni = "2. Derece Obez";
        durumRengi = "text-rose-700";
      }

      // 3. İdeal Kilo Aralığı (Dünya Sağlık Örgütü: 18.5 - 24.9 arası)
      // Formül: Hedef VKİ * Boy(m)²
      const idealAltSinir = 18.5 * (boyMetre * boyMetre);
      const idealUstSinir = 24.9 * (boyMetre * boyMetre);

      // 4. İdeal Kiloya Uzaklık
      // Eğer zayıfsa kilo almalı, kiloluysa vermeli
      let kiloFarki = 0;
      if (vkiDegeri < 18.5) {
        kiloFarki = idealAltSinir - kilo; // Alması gereken
      } else if (vkiDegeri > 25) {
        kiloFarki = kilo - idealUstSinir; // Vermesi gereken
      }

      setSonuc({
        vki: vkiDegeri,
        durum: durumMetni,
        renk: durumRengi,
        idealAlt: idealAltSinir,
        idealUst: idealUstSinir,
        fark: kiloFarki,
        hesaplandi: true
      });

    } else {
      setSonuc({ ...sonuc, hesaplandi: false });
    }
  }, [kilo, boy, cinsiyet]);

  return (
    <div className="min-h-screen bg-slate-50 pt-32 pb-12 px-4">
      <div className="max-w-6xl mx-auto">
        
        {/* Başlık */}
        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-2">
            İdeal Kilo Hesaplama
          </h1>
          <p className="text-slate-500 max-w-2xl mx-auto">
            Vücut Kitle İndeksi (VKİ) değerinizi öğrenin, ideal kilonuza ne kadar kaldığını ücretsiz analiz edin.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* --- SOL TARA: GİRİŞ FORMU (Cols-5) --- */}
          <div className="lg:col-span-5 bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-slate-100">
            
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

            {/* Boy ve Kilo */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Boy (cm)</label>
                <div className="relative">
                  <input
                    type="number"
                    placeholder="170"
                    value={boy}
                    onChange={(e) => setBoy(e.target.value === "" ? "" : parseFloat(e.target.value))}
                    className="w-full pl-4 pr-10 py-3 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-rose-500"
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs font-bold">CM</span>
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Kilo (kg)</label>
                <div className="relative">
                  <input
                    type="number"
                    placeholder="70"
                    value={kilo}
                    onChange={(e) => setKilo(e.target.value === "" ? "" : parseFloat(e.target.value))}
                    className="w-full pl-4 pr-10 py-3 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-rose-500"
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs font-bold">KG</span>
                </div>
              </div>
            </div>

            {/* Bilgi Notu */}
            <div className="bg-rose-50 p-4 rounded-xl text-sm text-rose-800 border border-rose-100 leading-relaxed">
                <i className="fa-solid fa-heart-pulse mr-2"></i>
                Vücut Kitle İndeksi, Dünya Sağlık Örgütü (WHO) standartlarına göre hesaplanmaktadır.
            </div>

          </div>

          {/* --- SAĞ TARA: SONUÇ KARTI (Cols-7) --- */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Büyük Sonuç Kartı */}
            <div className={`bg-white p-8 rounded-3xl shadow-xl shadow-slate-200/60 border border-slate-100 relative overflow-hidden transition-all duration-300 ${sonuc.hesaplandi ? 'ring-2 ring-rose-500/10' : ''}`}>
                
                <div className="relative z-10 flex flex-col md:flex-row gap-8 items-center md:items-start">
                    
                    {/* Sol: VKİ Puanı */}
                    <div className="text-center md:text-left">
                        <h3 className="text-slate-400 font-bold text-xs uppercase mb-1">Vücut Kitle İndeksiniz</h3>
                        <div className={`text-5xl md:text-6xl font-extrabold tracking-tight ${sonuc.hesaplandi ? sonuc.renk : 'text-slate-200'}`}>
                            {sonuc.hesaplandi ? sonuc.vki.toFixed(1) : "--.-"}
                        </div>
                        <div className={`mt-2 inline-block px-3 py-1 rounded-full text-sm font-bold ${sonuc.hesaplandi ? 'bg-slate-100 ' + sonuc.renk : 'bg-slate-50 text-slate-300'}`}>
                            {sonuc.hesaplandi ? sonuc.durum : "Veri Bekleniyor"}
                        </div>
                    </div>

                    {/* Sağ: İdeal Kilo Bilgisi */}
                    {sonuc.hesaplandi && (
                        <div className="flex-1 bg-slate-50 rounded-2xl p-5 border border-slate-100 w-full">
                            <h4 className="font-bold text-slate-800 mb-3 flex items-center gap-2">
                                <i className="fa-solid fa-bullseye text-rose-500"></i> İdeal Kilo Hedefi
                            </h4>
                            <div className="flex justify-between items-end mb-1">
                                <span className="text-sm text-slate-500">Olmanız Gereken</span>
                                <span className="text-xl font-bold text-slate-900">
                                    {sonuc.idealAlt.toFixed(0)} - {sonuc.idealUst.toFixed(0)} kg
                                </span>
                            </div>
                            
                            {/* Tavsiye */}
                            {sonuc.fark > 1 ? (
                                <div className="mt-3 text-sm font-medium text-slate-600">
                                    Sağlıklı bir yaşam için yaklaşık <strong className="text-rose-600">{sonuc.fark.toFixed(1)} kg</strong> {sonuc.vki > 25 ? "vermeniz" : "almanız"} önerilir.
                                </div>
                            ) : (
                                <div className="mt-3 text-sm font-bold text-emerald-600">
                                    Harika! İdeal kilonuzdasınız. Aynen devam! 🎉
                                </div>
                            )}
                        </div>
                    )}
                </div>

                {/* Görsel Bar (Progress) */}
                {sonuc.hesaplandi && (
                    <div className="mt-8">
                        <div className="h-4 bg-slate-100 rounded-full overflow-hidden flex relative">
                             {/* Renkli Segmentler */}
                             <div className="h-full bg-yellow-400 w-[18.5%]" title="Zayıf"></div>
                             <div className="h-full bg-emerald-500 w-[20%]" title="Normal"></div> {/* 18.5 - 25 arası genişlik kabaca */}
                             <div className="h-full bg-orange-400 w-[15%]" title="Kilolu"></div>
                             <div className="h-full bg-rose-500 flex-1" title="Obez"></div>
                             
                             {/* İmleç (Kullanıcının Yeri) */}
                             {/* VKİ 50'yi geçerse barın dışına taşmasın diye max 100 limitliyoruz */}
                             <div 
                                className="absolute top-0 bottom-0 w-1 bg-slate-800 shadow-lg border-x border-white transform -translate-x-1/2 transition-all duration-700"
                                style={{ left: `${Math.min((sonuc.vki / 50) * 100, 100)}%` }}
                             ></div>
                        </div>
                        <div className="flex justify-between text-[10px] text-slate-400 font-bold mt-1 px-1">
                            <span>0</span>
                            <span className="pl-8">18.5</span>
                            <span className="pl-4">25.0</span>
                            <span className="pl-2">30.0</span>
                            <span>50+</span>
                        </div>
                    </div>
                )}
            </div>

            {/* VKİ Tablosu */}
            <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
                <div className="bg-slate-50 px-6 py-4 border-b border-slate-200">
                    <h3 className="font-bold text-slate-800">VKİ Sınıflandırma Tablosu</h3>
                </div>
                <table className="w-full text-sm text-left">
                    <tbody className="divide-y divide-slate-100">
                        <tr className={sonuc.hesaplandi && sonuc.vki < 18.5 ? "bg-yellow-50" : ""}>
                            <td className="px-6 py-3 font-medium text-slate-600">0 - 18.4</td>
                            <td className="px-6 py-3 font-bold text-yellow-600 text-right">Zayıf</td>
                        </tr>
                        <tr className={sonuc.hesaplandi && sonuc.vki >= 18.5 && sonuc.vki < 25 ? "bg-emerald-50" : ""}>
                            <td className="px-6 py-3 font-medium text-slate-600">18.5 - 24.9</td>
                            <td className="px-6 py-3 font-bold text-emerald-600 text-right">Normal</td>
                        </tr>
                        <tr className={sonuc.hesaplandi && sonuc.vki >= 25 && sonuc.vki < 30 ? "bg-orange-50" : ""}>
                            <td className="px-6 py-3 font-medium text-slate-600">25.0 - 29.9</td>
                            <td className="px-6 py-3 font-bold text-orange-600 text-right">Fazla Kilolu</td>
                        </tr>
                        <tr className={sonuc.hesaplandi && sonuc.vki >= 30 ? "bg-rose-50" : ""}>
                            <td className="px-6 py-3 font-medium text-slate-600">30.0 ve üzeri</td>
                            <td className="px-6 py-3 font-bold text-rose-600 text-right">Obez</td>
                        </tr>
                    </tbody>
                </table>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}