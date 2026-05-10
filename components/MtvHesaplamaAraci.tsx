"use client";

import { useState, useEffect } from "react";
import { getDynamicSeo } from "@/lib/seo";

export async function generateMetadata() {
  return await getDynamicSeo("/mtv-hesaplama", {
    title: "MTV Hesaplama 2026 - Motorlu Taşıtlar Vergisi",
    description: "Aracınızın yaşına ve motor hacmine göre 2026 MTV tutarını hesaplayın. Ocak ve Temmuz taksitlerini öğrenin.",
    keywords: ["mtv hesaplama", "motorlu taşıtlar vergisi", "araç vergisi", "2026 mtv"]
  });
}

export default function MtvHesaplama() {
  // --- STATE'LER ---
  const [aracTipi, setAracTipi] = useState("otomobil");
  const [motorHacmi, setMotorHacmi] = useState("1301-1600");
  const [aracYasi, setAracYasi] = useState("1-3");
  
  // Sonuç State
  const [sonuc, setSonuc] = useState({
    yillikTutar: 0,
    altiaAylikTutar: 0,
    hesaplandi: false
  });

  // --- 2026 SİMÜLASYON VERİLERİ (Mantıksal Matris) ---
  // Not: Bu veriler 2026 tahmini zam oranlarına göre yaklaşık değerlerdir.
  const vergiMatrisi: any = {
    otomobil: {
      "0-1300": 10500,
      "1301-1600": 18200, // En popüler segment
      "1601-1800": 32000,
      "1801-2000": 51000,
      "2001-2500": 76000,
      "4001+": 160000
    },
    motosiklet: {
      "100-250": 1800,
      "251-650": 4500,
      "651-1200": 11000,
      "1200+": 27000
    },
    minibus: {
      "standart": 5400 // Minibüslerde motor hacmi genelde sabit vergilendirilir
    },
    panelvan: {
      "0-1900": 7200,
      "1901+": 11000
    }
  };

  const yasIndirimleri: any = {
    "1-3": 1.0,   // İndirim yok
    "4-6": 0.70,  // %30 İndirim
    "7-11": 0.40, // %60 İndirim
    "12-15": 0.20,// %80 İndirim
    "16+": 0.05   // %95 İndirim
  };

  // --- HESAPLAMA MOTORU ---
  const hesapla = () => {
    let bazTutar = 0;

    // 1. Araç Tipine Göre Baz Tutarı Bul
    if (aracTipi === "otomobil" || aracTipi === "motosiklet" || aracTipi === "panelvan") {
      bazTutar = vergiMatrisi[aracTipi][motorHacmi] || 0;
    } else {
      // Minibüs gibi tek tip vergisi olanlar
      bazTutar = vergiMatrisi[aracTipi]["standart"] || 0;
    }

    // 2. Yaş İndirimini Uygula
    const carpan = yasIndirimleri[aracYasi] || 1;
    const hesaplananYillik = bazTutar * carpan;

    setSonuc({
      yillikTutar: hesaplananYillik,
      altiaAylikTutar: hesaplananYillik / 2,
      hesaplandi: true
    });
  };

  // Seçim değişince otomatik hesapla (Opsiyonel: Butona da bağlanabilir)
  useEffect(() => {
    hesapla();
  }, [aracTipi, motorHacmi, aracYasi]);

  // Araç tipi değişince motor hacmi listesini sıfırla/güncelle
  useEffect(() => {
    if (aracTipi === "motosiklet") setMotorHacmi("251-650");
    else if (aracTipi === "otomobil") setMotorHacmi("1301-1600");
    else if (aracTipi === "panelvan") setMotorHacmi("0-1900");
  }, [aracTipi]);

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
            MTV Hesaplama <span className="text-blue-600">(2026)</span>
          </h1>
          <p className="text-slate-500 max-w-2xl mx-auto">
            Aracınızın yaşına ve motor hacmine göre ödemeniz gereken Motorlu Taşıtlar Vergisini öğrenin.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* --- SOL TARA: GİRİŞ FORMU (Cols-5) --- */}
          <div className="lg:col-span-5 bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-slate-100">
            
            {/* Araç Tipi Seçimi */}
            <div className="mb-6">
              <label className="block text-sm font-bold text-slate-700 mb-2">Araç Tipi</label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => setAracTipi("otomobil")}
                  className={`py-3 px-2 rounded-xl text-sm font-bold border transition-all flex items-center justify-center gap-2 ${aracTipi === "otomobil" ? "bg-blue-600 text-white border-blue-600" : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"}`}
                >
                  <i className="fa-solid fa-car"></i> Otomobil
                </button>
                <button
                  onClick={() => setAracTipi("motosiklet")}
                  className={`py-3 px-2 rounded-xl text-sm font-bold border transition-all flex items-center justify-center gap-2 ${aracTipi === "motosiklet" ? "bg-blue-600 text-white border-blue-600" : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"}`}
                >
                  <i className="fa-solid fa-motorcycle"></i> Motosiklet
                </button>
                <button
                  onClick={() => setAracTipi("panelvan")}
                  className={`py-3 px-2 rounded-xl text-sm font-bold border transition-all flex items-center justify-center gap-2 ${aracTipi === "panelvan" ? "bg-blue-600 text-white border-blue-600" : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"}`}
                >
                  <i className="fa-solid fa-truck-pickup"></i> Panelvan
                </button>
                <button
                  onClick={() => setAracTipi("minibus")}
                  className={`py-3 px-2 rounded-xl text-sm font-bold border transition-all flex items-center justify-center gap-2 ${aracTipi === "minibus" ? "bg-blue-600 text-white border-blue-600" : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"}`}
                >
                  <i className="fa-solid fa-van-shuttle"></i> Minibüs
                </button>
              </div>
            </div>

            {/* Motor Hacmi (Dinamik Dropdown) */}
            {aracTipi !== "minibus" && (
                <div className="mb-6">
                <label className="block text-sm font-bold text-slate-700 mb-2">Motor Hacmi (cc)</label>
                <div className="relative">
                    <select
                    value={motorHacmi}
                    onChange={(e) => setMotorHacmi(e.target.value)}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-bold focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none cursor-pointer"
                    >
                        {aracTipi === "otomobil" && (
                            <>
                                <option value="0-1300">0 - 1300 cc</option>
                                <option value="1301-1600">1301 - 1600 cc (En Yaygın)</option>
                                <option value="1601-1800">1601 - 1800 cc</option>
                                <option value="1801-2000">1801 - 2000 cc</option>
                                <option value="2001-2500">2001 - 2500 cc</option>
                                <option value="4001+">4001 cc ve üzeri</option>
                            </>
                        )}
                        {aracTipi === "motosiklet" && (
                            <>
                                <option value="100-250">100 - 250 cc</option>
                                <option value="251-650">251 - 650 cc</option>
                                <option value="651-1200">651 - 1200 cc</option>
                                <option value="1200+">1200 cc ve üzeri</option>
                            </>
                        )}
                        {aracTipi === "panelvan" && (
                            <>
                                <option value="0-1900">0 - 1900 cc</option>
                                <option value="1901+">1901 cc ve üzeri</option>
                            </>
                        )}
                    </select>
                    <i className="fa-solid fa-chevron-down absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"></i>
                </div>
                </div>
            )}

            {/* Araç Yaşı */}
            <div className="mb-6">
              <label className="block text-sm font-bold text-slate-700 mb-2">Araç Yaşı</label>
              <div className="relative">
                <select
                  value={aracYasi}
                  onChange={(e) => setAracYasi(e.target.value)}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-bold focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none cursor-pointer"
                >
                  <option value="1-3">1 - 3 Yaş (En Yüksek)</option>
                  <option value="4-6">4 - 6 Yaş</option>
                  <option value="7-11">7 - 11 Yaş</option>
                  <option value="12-15">12 - 15 Yaş</option>
                  <option value="16+">16 Yaş ve Üzeri</option>
                </select>
                <i className="fa-solid fa-chevron-down absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"></i>
              </div>
            </div>

            {/* Bilgi Kutusu */}
            <div className="bg-yellow-50 p-4 rounded-xl border border-yellow-100 flex gap-3">
                <i className="fa-solid fa-triangle-exclamation text-yellow-600 mt-0.5"></i>
                <div className="text-xs text-yellow-800 font-medium">
                    Elektrikli araçların MTV tutarı, aynı motor gücüne denk gelen benzinli araçların %25'i kadardır.
                </div>
            </div>

          </div>

          {/* --- SAĞ TARA: SONUÇ KARTI (Cols-7) --- */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Plaka Tasarımlı Sonuç Kartı */}
            <div className="bg-white p-2 rounded-xl shadow-xl shadow-slate-200 border border-slate-200">
                <div className="border-4 border-slate-900 rounded-lg p-6 md:p-10 relative overflow-hidden bg-white">
                    
                    {/* TR Mavi Alan */}
                    <div className="absolute left-0 top-0 bottom-0 w-12 md:w-16 bg-blue-600 flex flex-col items-center justify-end pb-4 z-10">
                         <span className="text-white font-bold text-lg">TR</span>
                    </div>

                    <div className="ml-12 md:ml-16 pl-4 md:pl-8 text-center">
                        <h3 className="text-slate-400 font-medium uppercase tracking-widest text-sm mb-2">
                            2026 YILLIK MTV TUTARI
                        </h3>
                        <div className="text-4xl md:text-6xl font-black text-slate-900 tracking-tight font-mono">
                            {formatCurrency(sonuc.yillikTutar)}
                        </div>
                    </div>

                    {/* Hologram Efekti */}
                    <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-tr from-transparent via-white/40 to-transparent opacity-50 pointer-events-none"></div>
                </div>
            </div>

            {/* Taksit Detayları */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Ocak Taksiti */}
                <div className="bg-slate-900 text-white p-6 rounded-2xl shadow-lg relative overflow-hidden group">
                    <div className="absolute right-0 top-0 w-20 h-20 bg-blue-600 rounded-bl-full opacity-20 transition-transform group-hover:scale-125"></div>
                    <div className="relative z-10">
                        <div className="text-slate-400 text-sm font-bold mb-1">1. Taksit (Ocak)</div>
                        <div className="text-2xl font-bold">{formatCurrency(sonuc.altiaAylikTutar)}</div>
                        <div className="mt-4 inline-block bg-blue-600/20 text-blue-300 text-xs px-2 py-1 rounded font-bold">
                            Son Ödeme: 31 Ocak
                        </div>
                    </div>
                </div>

                {/* Temmuz Taksiti */}
                <div className="bg-white text-slate-900 p-6 rounded-2xl shadow-sm border border-slate-200 relative overflow-hidden group">
                     <div className="absolute right-0 top-0 w-20 h-20 bg-orange-100 rounded-bl-full transition-transform group-hover:scale-125"></div>
                    <div className="relative z-10">
                        <div className="text-slate-500 text-sm font-bold mb-1">2. Taksit (Temmuz)</div>
                        <div className="text-2xl font-bold">{formatCurrency(sonuc.altiaAylikTutar)}</div>
                        <div className="mt-4 inline-block bg-orange-50 text-orange-600 text-xs px-2 py-1 rounded font-bold border border-orange-100">
                            Son Ödeme: 31 Temmuz
                        </div>
                    </div>
                </div>
            </div>

          </div>

        </div>

        {/* --- SEO METNİ --- */}
        <div className="mt-16 border-t border-slate-200 pt-10">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Motorlu Taşıtlar Vergisi (MTV) Nedir?</h2>
            <div className="prose prose-slate text-slate-500 max-w-none">
                <p>
                    Motorlu Taşıtlar Vergisi (MTV), Karayolları Trafik Kanunu'na göre tescil edilmiş araçlardan her yıl alınan bir vergidir. 
                    Vergi tutarı aracın <strong>yaşına</strong>, <strong>motor silindir hacmine</strong> ve <strong>tescil tarihine</strong> göre değişiklik gösterir.
                </p>
                <p>
                    <strong>Ödeme Dönemleri:</strong> MTV ödemeleri her yıl iki eşit taksit halinde yapılır. 
                    İlk taksit <strong>Ocak</strong> ayında, ikinci taksit ise <strong>Temmuz</strong> ayında ödenir.
                </p>
                <p>
                    HesapPro MTV aracı, 2026 yılı için öngörülen Yeniden Değerleme Oranı dikkate alınarak simüle edilmiş yaklaşık değerleri sunar.
                </p>
            </div>
        </div>

      </div>
    </div>
  );
}