"use client";

import { useState, useEffect } from "react";
import { getDynamicSeo } from "@/lib/seo";

export async function generateMetadata() {
  return await getDynamicSeo("/gebelik-hesaplama", {
    title: "Gebelik Hesaplama - Kaç Haftalık Hamileyim?",
    description: "Son adet tarihinize göre gebelik haftanızı ve tahmini doğum tarihinizi hesaplayın. Hafta hafta gebelik takibi.",
    keywords: ["gebelik hesaplama", "kaç haftalık hamileyim", "doğum tarihi hesaplama"]
  });
}

// ... Altına sayfanın kendi kodları gelecek

export default function GebelikHesaplama() {
  // --- STATE'LER ---
  const [sat, setSat] = useState(""); // Son Adet Tarihi
  
  // Sonuç State
  const [sonuc, setSonuc] = useState<any>({
    hafta: 0,
    gun: 0,
    kalanGun: 0,
    dogumTarihi: "",
    trimester: 0,
    yuzde: 0,
    bebekBoyut: null,
    burc: "",
    hesaplandi: false
  });

  // --- BEBEK BOYUTLARI VERİTABANI (Meyve/Sebze) ---
  const bebekBoyutlari = [
    { hafta: 4, meyve: "Haşhaş Tohumu", icon: "🌱" },
    { hafta: 5, meyve: "Susam Tanesi", icon: "🌾" },
    { hafta: 6, meyve: "Mercimek", icon: "🫘" },
    { hafta: 7, meyve: "Yaban Mersini", icon: "🫐" },
    { hafta: 8, meyve: "Barbunya", icon: "🫘" },
    { hafta: 9, meyve: "Zeytin", icon: "🫒" },
    { hafta: 10, meyve: "Erik", icon: "🟣" },
    { hafta: 11, meyve: "Misket Limonu", icon: "🍋‍🟩" },
    { hafta: 12, meyve: "Erik", icon: "🟣" },
    { hafta: 13, meyve: "Limon", icon: "🍋" },
    { hafta: 14, meyve: "Şeftali", icon: "🍑" },
    { hafta: 15, meyve: "Elma", icon: "🍎" },
    { hafta: 16, meyve: "Avokado", icon: "🥑" },
    { hafta: 17, meyve: "Nar", icon: "🧧" },
    { hafta: 18, meyve: "Dolmalık Biber", icon: "🫑" },
    { hafta: 19, meyve: "Domates", icon: "🍅" },
    { hafta: 20, meyve: "Muz", icon: "🍌" },
    { hafta: 21, meyve: "Havuç", icon: "🥕" },
    { hafta: 22, meyve: "Hindistan Cevizi", icon: "🥥" },
    { hafta: 23, meyve: "Greyfurt", icon: "🍊" },
    { hafta: 24, meyve: "Mısır", icon: "🌽" },
    { hafta: 25, meyve: "Karnabahar", icon: "🥦" },
    { hafta: 26, meyve: "Marul", icon: "🥬" },
    { hafta: 27, meyve: "Şalgam", icon: "🍠" },
    { hafta: 28, meyve: "Patlıcan", icon: "🍆" },
    { hafta: 29, meyve: "Balkabağı (Küçük)", icon: "🎃" },
    { hafta: 30, meyve: "Lahana", icon: "🥬" },
    { hafta: 31, meyve: "Hindistan Cevizi", icon: "🥥" },
    { hafta: 32, meyve: "Marul", icon: "🥬" },
    { hafta: 33, meyve: "Ananas", icon: "🍍" },
    { hafta: 34, meyve: "Kavun", icon: "🍈" },
    { hafta: 35, meyve: "Bal Kabağı", icon: "🎃" },
    { hafta: 36, meyve: "Karpuz (Küçük)", icon: "🍉" },
    { hafta: 37, meyve: "Pazı", icon: "🥬" },
    { hafta: 38, meyve: "Pırasa", icon: "🥬" },
    { hafta: 39, meyve: "Karpuz", icon: "🍉" },
    { hafta: 40, meyve: "Balkabağı (Büyük)", icon: "🎃" },
    { hafta: 41, meyve: "Artık Doğmalı! 😅", icon: "👶" },
  ];

  // --- BURÇ HESAPLAMA ---
  const burcBul = (tarih: Date) => {
    const gun = tarih.getDate();
    const ay = tarih.getMonth() + 1; // 0-11 arası olduğu için +1

    if ((ay === 3 && gun >= 21) || (ay === 4 && gun <= 20)) return "Koç";
    if ((ay === 4 && gun >= 21) || (ay === 5 && gun <= 20)) return "Boğa";
    if ((ay === 5 && gun >= 21) || (ay === 6 && gun <= 21)) return "İkizler";
    if ((ay === 6 && gun >= 22) || (ay === 7 && gun <= 22)) return "Yengeç";
    if ((ay === 7 && gun >= 23) || (ay === 8 && gun <= 22)) return "Aslan";
    if ((ay === 8 && gun >= 23) || (ay === 9 && gun <= 22)) return "Başak";
    if ((ay === 9 && gun >= 23) || (ay === 10 && gun <= 22)) return "Terazi";
    if ((ay === 10 && gun >= 23) || (ay === 11 && gun <= 21)) return "Akrep";
    if ((ay === 11 && gun >= 22) || (ay === 12 && gun <= 21)) return "Yay";
    if ((ay === 12 && gun >= 22) || (ay === 1 && gun <= 19)) return "Oğlak";
    if ((ay === 1 && gun >= 20) || (ay === 2 && gun <= 18)) return "Kova";
    return "Balık";
  };

  // --- HESAPLAMA MOTORU ---
  const hesapla = () => {
    if (!sat) return;

    const satTarihi = new Date(sat);
    const bugun = new Date();
    
    // Geçerlilik Kontrolü
    if (satTarihi > bugun) {
        alert("Son adet tarihi bugünden ileri olamaz!");
        return;
    }

    // 1. Tahmini Doğum Tarihi (SAT + 280 gün)
    const dogumTarihi = new Date(satTarihi);
    dogumTarihi.setDate(satTarihi.getDate() + 280);

    // 2. Gebelik Süresi (Bugün - SAT)
    const farkMs = bugun.getTime() - satTarihi.getTime();
    const toplamGun = Math.floor(farkMs / (1000 * 60 * 60 * 24));
    
    const hafta = Math.floor(toplamGun / 7);
    const gun = toplamGun % 7;
    const kalanGun = 280 - toplamGun;

    // 3. İlerleme Yüzdesi
    let yuzde = (toplamGun / 280) * 100;
    if (yuzde > 100) yuzde = 100;

    // 4. Trimester
    let trimester = 1;
    if (hafta >= 13 && hafta < 27) trimester = 2;
    if (hafta >= 27) trimester = 3;

    // 5. Bebek Boyutu (Meyve)
    // En yakın haftayı bul
    const bebekDurumu = bebekBoyutlari.find(b => b.hafta === hafta) || bebekBoyutlari[bebekBoyutlari.length - 1];
    
    // Eğer henüz çok küçükse
    let aktifBebek = bebekDurumu;
    if (hafta < 4) aktifBebek = { hafta: hafta, meyve: "Henüz bir tohum", icon: "✨" };

    // 6. Burç
    const bebekBurcu = burcBul(dogumTarihi);

    setSonuc({
        hafta,
        gun,
        kalanGun: kalanGun > 0 ? kalanGun : 0,
        dogumTarihi: dogumTarihi.toLocaleDateString("tr-TR", { day: 'numeric', month: 'long', year: 'numeric' }),
        trimester,
        yuzde,
        bebekBoyut: aktifBebek,
        burc: bebekBurcu,
        hesaplandi: true
    });
  };

  return (
    <div className="min-h-screen bg-pink-50/50 pt-32 pb-12 px-4">
      <div className="max-w-5xl mx-auto">
        
        {/* Başlık */}
        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-2">
            Gebelik Hesaplama
          </h1>
          <p className="text-slate-500 max-w-2xl mx-auto">
            Son adet tarihinizi girin, bebeğinizin gelişimini, tahmini doğum tarihini ve şu anki boyutunu öğrenin.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* --- SOL TARA: GİRİŞ FORMU (Cols-5) --- */}
          <div className="lg:col-span-5 bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-pink-100">
            
            <div className="mb-6">
              <label className="block text-sm font-bold text-slate-700 mb-2">
                Son Adet Tarihi (SAT)
              </label>
              <input
                type="date"
                value={sat}
                onChange={(e) => setSat(e.target.value)}
                className="w-full px-4 py-4 bg-pink-50/50 border border-pink-200 rounded-xl text-slate-700 font-medium focus:ring-2 focus:ring-pink-400 focus:border-pink-400 focus:outline-none cursor-pointer"
              />
              <p className="text-xs text-slate-400 mt-2">
                * Son adet kanamanızın başladığı ilk günü seçiniz.
              </p>
            </div>

            <button
                onClick={hesapla}
                disabled={!sat}
                className="w-full py-4 bg-pink-500 hover:bg-pink-600 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-bold rounded-xl shadow-lg shadow-pink-500/30 transition-all flex items-center justify-center gap-2"
            >
                <i className="fa-solid fa-baby"></i>
                HESAPLA
            </button>

            {/* Bilgi Kutusu */}
            <div className="mt-6 bg-white border border-pink-100 p-4 rounded-2xl flex gap-3 shadow-sm">
                <div className="w-10 h-10 bg-pink-100 rounded-full flex items-center justify-center flex-shrink-0 text-pink-500">
                    <i className="fa-solid fa-calendar-check"></i>
                </div>
                <div className="text-sm text-slate-600">
                    <strong>Naegele Kuralı:</strong> Doğum tarihi hesaplanırken, son adet tarihine 7 gün eklenip 3 ay geriye gidilerek (veya 280 gün eklenerek) tahmini tarih bulunur.
                </div>
            </div>

          </div>

          {/* --- SAĞ TARA: SONUÇ KARTI (Cols-7) --- */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Büyük Sonuç Kartı */}
            {sonuc.hesaplandi ? (
                <div className="bg-white rounded-3xl shadow-xl shadow-pink-100 border border-pink-100 overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500">
                    
                    {/* Üst Kısım: Bebek Boyutu */}
                    <div className="bg-gradient-to-r from-pink-500 to-rose-400 p-8 text-white relative overflow-hidden">
                        <div className="relative z-10 flex flex-col md:flex-row items-center gap-6">
                            <div className="w-24 h-24 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-6xl shadow-inner border-2 border-white/30">
                                {sonuc.bebekBoyut?.icon}
                            </div>
                            <div className="text-center md:text-left">
                                <h3 className="text-pink-100 font-bold uppercase text-xs tracking-wider mb-1">Bebeğinizin Tahmini Boyutu</h3>
                                <div className="text-3xl font-extrabold">{sonuc.bebekBoyut?.meyve}</div>
                                <div className="text-sm text-pink-50 mt-1 opacity-90">kadar oldu!</div>
                            </div>
                        </div>
                        {/* Arkaplan Süsü */}
                        <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-white opacity-10 rounded-full blur-3xl"></div>
                    </div>

                    {/* Alt Kısım: Detaylar */}
                    <div className="p-8">
                        
                        {/* Hafta / Gün */}
                        <div className="flex items-baseline gap-2 mb-6 justify-center md:justify-start">
                            <span className="text-5xl font-extrabold text-slate-800">{sonuc.hafta}</span>
                            <span className="text-xl font-bold text-slate-500">Hafta</span>
                            <span className="text-5xl font-extrabold text-slate-800 ml-4">{sonuc.gun}</span>
                            <span className="text-xl font-bold text-slate-500">Günlük</span>
                        </div>

                        {/* Progress Bar (Timeline) */}
                        <div className="mb-8">
                            <div className="flex justify-between text-xs font-bold text-slate-400 mb-2 uppercase">
                                <span>Başlangıç</span>
                                <span>%{(sonuc.yuzde).toFixed(0)} Tamamlandı</span>
                                <span>Doğum</span>
                            </div>
                            <div className="h-4 bg-slate-100 rounded-full overflow-hidden relative">
                                <div 
                                    className="h-full bg-gradient-to-r from-pink-300 to-pink-500 transition-all duration-1000 ease-out"
                                    style={{ width: `${sonuc.yuzde}%` }}
                                ></div>
                                {/* Trimester Çizgileri */}
                                <div className="absolute top-0 bottom-0 left-[33%] w-0.5 bg-white/50" title="2. Trimester Başı"></div>
                                <div className="absolute top-0 bottom-0 left-[66%] w-0.5 bg-white/50" title="3. Trimester Başı"></div>
                            </div>
                            <div className="flex justify-between text-[10px] text-slate-400 mt-1">
                                <span>1. Trimester</span>
                                <span>2. Trimester</span>
                                <span>3. Trimester</span>
                            </div>
                        </div>

                        {/* Kartlar Grid */}
                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-pink-50 rounded-2xl p-4 border border-pink-100">
                                <div className="text-xs text-pink-600 font-bold uppercase mb-1">Tahmini Doğum</div>
                                <div className="text-lg font-bold text-slate-800">{sonuc.dogumTarihi}</div>
                            </div>
                            <div className="bg-purple-50 rounded-2xl p-4 border border-purple-100">
                                <div className="text-xs text-purple-600 font-bold uppercase mb-1">Kalan Süre</div>
                                <div className="text-lg font-bold text-slate-800">{sonuc.kalanGun} Gün</div>
                            </div>
                            <div className="bg-orange-50 rounded-2xl p-4 border border-orange-100">
                                <div className="text-xs text-orange-600 font-bold uppercase mb-1">İçinde Olduğunuz</div>
                                <div className="text-lg font-bold text-slate-800">{sonuc.trimester}. Trimester</div>
                            </div>
                            <div className="bg-blue-50 rounded-2xl p-4 border border-blue-100">
                                <div className="text-xs text-blue-600 font-bold uppercase mb-1">Bebeğin Burcu</div>
                                <div className="text-lg font-bold text-slate-800 flex items-center gap-2">
                                    {sonuc.burc} <i className="fa-solid fa-star text-xs opacity-50"></i>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            ) : (
                <div className="bg-white rounded-3xl border border-dashed border-pink-200 p-12 flex flex-col items-center justify-center text-center opacity-70">
                    <div className="w-20 h-20 bg-pink-50 rounded-full flex items-center justify-center mb-4 text-3xl animate-bounce">
                        🤰
                    </div>
                    <h3 className="text-lg font-bold text-slate-600">Heyecanlı Bekleyiş!</h3>
                    <p className="text-slate-400 max-w-xs mt-2">
                        Bebeğinizin gelişim yolculuğunu görmek için sol taraftan "Son Adet Tarihinizi" seçip hesapla butonuna basın.
                    </p>
                </div>
            )}

          </div>

        </div>

      </div>
    </div>
  );
}