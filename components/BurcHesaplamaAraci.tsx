"use client";

import { useState } from "react";
import { getDynamicSeo } from "@/lib/seo";

export async function generateMetadata() {
  return await getDynamicSeo("/burc-hesaplama", {
    title: "Burç Hesaplama - Yükselen ve Güneş Burcu Öğren",
    description: "Doğum tarihinize ve saatinize göre burcunuzu ve yükselen burcunuzu hesaplayın. Astroloji analizi.",
    keywords: ["burç hesaplama", "yükselen burç", "hangi burcum", "astroloji"]
  });
}

export default function BurcHesaplama() {
  // --- STATE'LER ---
  const [tarih, setTarih] = useState("");
  const [saat, setSaat] = useState("");
  const [sonuc, setSonuc] = useState<any>(null);

  // --- BURÇ VERİTABANI ---
  const burcBilgileri: any = {
    koc: { ad: "Koç", icon: "♈", element: "Ateş", nitelik: "Öncü", ozellik: "Cesur, enerjik, lider ruhlu, sabırsız." },
    boga: { ad: "Boğa", icon: "♉", element: "Toprak", nitelik: "Sabit", ozellik: "Güvenilir, sabırlı, lükse düşkün, inatçı." },
    ikizler: { ad: "İkizler", icon: "♊", element: "Hava", nitelik: "Değişken", ozellik: "Zeki, uyumlu, meraklı, kararsız." },
    yengec: { ad: "Yengeç", icon: "♋", element: "Su", nitelik: "Öncü", ozellik: "Duygusal, koruyucu, evcimen, alıngan." },
    aslan: { ad: "Aslan", icon: "♌", element: "Ateş", nitelik: "Sabit", ozellik: "Cömert, yaratıcı, gururlu, ilgi odağı." },
    basak: { ad: "Başak", icon: "♍", element: "Toprak", nitelik: "Değişken", ozellik: "Titiz, çalışkan, analitik, eleştirel." },
    terazi: { ad: "Terazi", icon: "♎", element: "Hava", nitelik: "Öncü", ozellik: "Adil, diplomatik, estetik, kararsız." },
    akrep: { ad: "Akrep", icon: "♏", element: "Su", nitelik: "Sabit", ozellik: "Tutkulu, gizemli, güçlü, kıskanç." },
    yay: { ad: "Yay", icon: "♐", element: "Ateş", nitelik: "Değişken", ozellik: "Özgür, iyimser, felsefi, patavatsız." },
    oglak: { ad: "Oğlak", icon: "♑", element: "Toprak", nitelik: "Öncü", ozellik: "Disiplinli, hırslı, ciddi, mesafeli." },
    kova: { ad: "Kova", icon: "♒", element: "Hava", nitelik: "Sabit", ozellik: "Yenilikçi, hümanist, bağımsız, isyankar." },
    balik: { ad: "Balık", icon: "♓", element: "Su", nitelik: "Değişken", ozellik: "Hayalperest, merhametli, sezgisel, kaçak." },
  };

  const burcSirasi = ["koc", "boga", "ikizler", "yengec", "aslan", "basak", "terazi", "akrep", "yay", "oglak", "kova", "balik"];

  // --- HESAPLAMA MOTORU ---
  const hesapla = () => {
    if (!tarih || !saat) {
        alert("Lütfen doğum tarihi ve saatini giriniz.");
        return;
    }

    const dogumTarihi = new Date(tarih);
    const gun = dogumTarihi.getDate();
    const ay = dogumTarihi.getMonth() + 1;
    const dogumSaati = parseInt(saat.split(":")[0]); // Sadece saati al (0-23)

    // 1. GÜNEŞ BURCU BULMA
    let gunesBurcuKey = "";

    if ((ay === 3 && gun >= 21) || (ay === 4 && gun <= 20)) gunesBurcuKey = "koc";
    else if ((ay === 4 && gun >= 21) || (ay === 5 && gun <= 20)) gunesBurcuKey = "boga";
    else if ((ay === 5 && gun >= 21) || (ay === 6 && gun <= 21)) gunesBurcuKey = "ikizler";
    else if ((ay === 6 && gun >= 22) || (ay === 7 && gun <= 22)) gunesBurcuKey = "yengec";
    else if ((ay === 7 && gun >= 23) || (ay === 8 && gun <= 22)) gunesBurcuKey = "aslan";
    else if ((ay === 8 && gun >= 23) || (ay === 9 && gun <= 22)) gunesBurcuKey = "basak";
    else if ((ay === 9 && gun >= 23) || (ay === 10 && gun <= 22)) gunesBurcuKey = "terazi";
    else if ((ay === 10 && gun >= 23) || (ay === 11 && gun <= 21)) gunesBurcuKey = "akrep";
    else if ((ay === 11 && gun >= 22) || (ay === 12 && gun <= 21)) gunesBurcuKey = "yay";
    else if ((ay === 12 && gun >= 22) || (ay === 1 && gun <= 19)) gunesBurcuKey = "oglak";
    else if ((ay === 1 && gun >= 20) || (ay === 2 && gun <= 18)) gunesBurcuKey = "kova";
    else gunesBurcuKey = "balik";

    // 2. YÜKSELEN BURCU TAHMİNİ (Basitleştirilmiş Yöntem)
    // Yükselen burç her 2 saatte bir değişir.
    // Sabah 06:00'da Güneş Burcu ile Yükselen aynı kabul edilir (Yaklaşık).
    // Örn: Koç burcu biri sabah 06:00'da doğarsa yükseleni Koç'tur. 08:00'da doğarsa Boğa olur.
    
    const gunesIndex = burcSirasi.indexOf(gunesBurcuKey);
    
    // Doğum saatinin 06:00'dan farkını bul (Her 2 saat = +1 Burç)
    // 06:00 baz alınır.
    let saatFarki = dogumSaati - 6;
    let ofset = Math.floor(saatFarki / 2);

    let yukselenIndex = (gunesIndex + ofset) % 12;
    if (yukselenIndex < 0) yukselenIndex += 12;

    const yukselenBurcuKey = burcSirasi[yukselenIndex];

    setSonuc({
        gunes: burcBilgileri[gunesBurcuKey],
        yukselen: burcBilgileri[yukselenBurcuKey]
    });
  };

  return (
    <div className="min-h-screen bg-[#0f172a] text-white pt-32 pb-12 px-4 relative overflow-hidden">
      
      {/* Arkaplan Yıldız Efekti */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-40">
        <div className="absolute top-10 left-10 w-1 h-1 bg-white rounded-full animate-pulse"></div>
        <div className="absolute top-40 right-20 w-1.5 h-1.5 bg-purple-400 rounded-full animate-pulse duration-1000"></div>
        <div className="absolute bottom-20 left-1/3 w-1 h-1 bg-blue-300 rounded-full animate-pulse duration-700"></div>
        <div className="absolute top-1/2 right-10 w-2 h-2 bg-yellow-200 rounded-full blur-[1px] animate-pulse"></div>
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        
        {/* Başlık */}
        <div className="text-center mb-12">
            <div className="w-20 h-20 mx-auto bg-gradient-to-tr from-purple-600 to-indigo-600 rounded-full flex items-center justify-center text-4xl shadow-lg shadow-purple-500/30 mb-6">
                🔮
            </div>
            <h1 className="text-3xl md:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-purple-200 via-pink-200 to-indigo-200 mb-4">
                Burç & Yükselen Hesaplama
            </h1>
            <p className="text-slate-400 max-w-xl mx-auto text-lg">
                Yıldızların konumuna göre karakter haritanızı çıkarın. Güneş burcunuzu ve yükseleninizi hemen öğrenin.
            </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
            
            {/* GİRİŞ KARTI */}
            <div className="bg-white/5 backdrop-blur-lg border border-white/10 p-8 rounded-3xl shadow-2xl">
                <h3 className="text-xl font-bold text-purple-200 mb-6 flex items-center gap-2">
                    <i className="fa-regular fa-calendar"></i> Doğum Bilgileri
                </h3>
                
                <div className="space-y-6">
                    <div>
                        <label className="block text-sm font-bold text-slate-400 mb-2">Doğum Tarihi</label>
                        <input 
                            type="date"
                            value={tarih}
                            onChange={(e) => setTarih(e.target.value)}
                            className="w-full bg-[#1e293b] border border-slate-700 text-white px-4 py-3 rounded-xl focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all cursor-pointer"
                        />
                    </div>
                    
                    <div>
                        <label className="block text-sm font-bold text-slate-400 mb-2">Doğum Saati (Önemli)</label>
                        <input 
                            type="time"
                            value={saat}
                            onChange={(e) => setSaat(e.target.value)}
                            className="w-full bg-[#1e293b] border border-slate-700 text-white px-4 py-3 rounded-xl focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all cursor-pointer"
                        />
                        <p className="text-xs text-slate-500 mt-2">
                            * Yükselen burcun doğru hesaplanması için doğum saati gereklidir.
                        </p>
                    </div>

                    <button 
                        onClick={hesapla}
                        className="w-full py-4 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold text-lg rounded-xl shadow-lg shadow-purple-600/30 transition-all active:scale-95 flex items-center justify-center gap-2"
                    >
                        <i className="fa-solid fa-wand-magic-sparkles"></i>
                        ANALİZ ET
                    </button>
                </div>
            </div>

            {/* SONUÇ ALANI */}
            <div className="space-y-6">
                
                {sonuc ? (
                    <div className="animate-in fade-in slide-in-from-bottom-8 duration-700 space-y-6">
                        
                        {/* Güneş Burcu Kartı */}
                        <div className="bg-gradient-to-br from-orange-500/20 to-red-500/20 border border-orange-500/30 p-6 rounded-3xl relative overflow-hidden group hover:border-orange-500/50 transition-colors">
                            <div className="flex items-center gap-4 relative z-10">
                                <div className="w-16 h-16 bg-gradient-to-br from-orange-400 to-red-500 rounded-2xl flex items-center justify-center text-3xl shadow-lg">
                                    {sonuc.gunes.icon}
                                </div>
                                <div>
                                    <div className="text-xs font-bold text-orange-300 uppercase tracking-widest">Güneş Burcun</div>
                                    <div className="text-3xl font-black text-white">{sonuc.gunes.ad}</div>
                                    <div className="text-sm text-orange-200/70">Öz Burcun</div>
                                </div>
                            </div>
                            <div className="mt-4 pt-4 border-t border-white/10 text-sm text-slate-300 leading-relaxed">
                                {sonuc.gunes.ozellik}
                            </div>
                            {/* Dekor */}
                            <div className="absolute -right-4 -bottom-4 text-8xl opacity-5 group-hover:opacity-10 transition-opacity rotate-12">{sonuc.gunes.icon}</div>
                        </div>

                        {/* Yükselen Burcu Kartı */}
                        <div className="bg-gradient-to-br from-blue-500/20 to-purple-500/20 border border-blue-500/30 p-6 rounded-3xl relative overflow-hidden group hover:border-blue-500/50 transition-colors">
                            <div className="flex items-center gap-4 relative z-10">
                                <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-purple-500 rounded-2xl flex items-center justify-center text-3xl shadow-lg">
                                    {sonuc.yukselen.icon}
                                </div>
                                <div>
                                    <div className="text-xs font-bold text-blue-300 uppercase tracking-widest">Yükselen Burcun</div>
                                    <div className="text-3xl font-black text-white">{sonuc.yukselen.ad}</div>
                                    <div className="text-sm text-blue-200/70">Dışarıya Yansıyan Yüzün</div>
                                </div>
                            </div>
                            <div className="mt-4 pt-4 border-t border-white/10 text-sm text-slate-300 leading-relaxed">
                                {sonuc.yukselen.ozellik}
                            </div>
                            {/* Dekor */}
                            <div className="absolute -right-4 -bottom-4 text-8xl opacity-5 group-hover:opacity-10 transition-opacity rotate-12">{sonuc.yukselen.icon}</div>
                        </div>

                        {/* Element Bilgisi */}
                        <div className="flex gap-4">
                            <div className="flex-1 bg-white/5 rounded-2xl p-4 text-center border border-white/10">
                                <div className="text-xs text-slate-400 uppercase mb-1">Element</div>
                                <div className="font-bold text-lg">{sonuc.gunes.element}</div>
                            </div>
                            <div className="flex-1 bg-white/5 rounded-2xl p-4 text-center border border-white/10">
                                <div className="text-xs text-slate-400 uppercase mb-1">Nitelik</div>
                                <div className="font-bold text-lg">{sonuc.gunes.nitelik}</div>
                            </div>
                        </div>

                    </div>
                ) : (
                    // BOŞ DURUM (PLACEHOLDER)
                    <div className="h-full min-h-[300px] bg-white/5 border border-white/10 rounded-3xl flex flex-col items-center justify-center text-center p-8 border-dashed">
                        <div className="w-24 h-24 rounded-full bg-white/5 flex items-center justify-center text-4xl mb-4 animate-pulse">
                            ✨
                        </div>
                        <h3 className="text-xl font-bold text-slate-300">Yıldızlar Seni Bekliyor</h3>
                        <p className="text-slate-500 text-sm mt-2 max-w-xs">
                            Karakter analizi ve element bilgilerinizi görmek için sol taraftan bilgilerinizi girin.
                        </p>
                    </div>
                )}

            </div>

        </div>

      </div>
    </div>
  );
}