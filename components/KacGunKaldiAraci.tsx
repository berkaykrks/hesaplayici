"use client";

import { useState, useEffect } from "react";
import { getDynamicSeo } from "@/lib/seo";

export async function generateMetadata() {
  return await getDynamicSeo("/kac-gun-kaldi", {
    title: "Kaç Gün Kaldı? - Tarih ve Süre Hesaplayıcı",
    description: "Seçtiğiniz tarihe kaç gün, kaç saat kaldığını hesaplayın. Bayramlar, sınavlar veya özel günler için geri sayım.",
    keywords: ["kaç gün kaldı", "geri sayım", "tarih hesaplama", "gün sayacı"]
  });
}

export default function KacGunKaldi() {
  // --- STATE'LER ---
  const [hedefTarih, setHedefTarih] = useState("");
  const [etkinlikAdi, setEtkinlikAdi] = useState("");
  
  // Sayaç State
  const [kalan, setKalan] = useState<any>(null);

  // --- HESAPLAMA MOTORU ---
  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (hedefTarih) {
      // İlk hesaplama
      hesapla();

      // Her saniye güncelle
      interval = setInterval(hesapla, 1000);
    }

    return () => clearInterval(interval);
  }, [hedefTarih]);

  const hesapla = () => {
    const simdi = new Date().getTime();
    const hedef = new Date(hedefTarih).getTime();
    const fark = hedef - simdi;

    if (fark > 0) {
      const gun = Math.floor(fark / (1000 * 60 * 60 * 24));
      const saat = Math.floor((fark % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const dakika = Math.floor((fark % (1000 * 60 * 60)) / (1000 * 60));
      const saniye = Math.floor((fark % (1000 * 60)) / 1000);

      // Toplam süreye oranla ilerleme çubuğu için (Basit simülasyon: Son 100 günden geriye)
      // Gerçek bir progress bar için başlangıç tarihini de bilmek gerekir ama
      // burada görsel amaçlı "Son 30 gün kaldıysa bar dolsun" mantığı yapabiliriz.
      
      setKalan({ gun, saat, dakika, saniye, bitti: false });
    } else {
      setKalan({ gun: 0, saat: 0, dakika: 0, saniye: 0, bitti: true });
    }
  };

  // --- HAZIR TARİHLER ---
  const hazirTarihSec = (tip: string) => {
    const bugun = new Date();
    let tarih = new Date();
    let isim = "";

    if (tip === "yilbasi") {
        tarih = new Date(bugun.getFullYear() + 1, 0, 1, 0, 0, 0); // 1 Ocak
        isim = "Yeni Yıl 🎄";
    } else if (tip === "yaz") {
        // Eğer Haziran'ı geçtiysek seneye, geçmediysek bu sene
        if (bugun.getMonth() > 5) tarih = new Date(bugun.getFullYear() + 1, 5, 15);
        else tarih = new Date(bugun.getFullYear(), 5, 15); // 15 Haziran (Okulların kapanışı genelde)
        isim = "Yaz Tatili ☀️";
    } else if (tip === "sevgililer") {
        if (bugun.getMonth() > 1 || (bugun.getMonth() === 1 && bugun.getDate() > 14)) {
            tarih = new Date(bugun.getFullYear() + 1, 1, 14);
        } else {
            tarih = new Date(bugun.getFullYear(), 1, 14);
        }
        isim = "Sevgililer Günü ❤️";
    }

    // Input formatına çevir (YYYY-MM-DDTHH:MM)
    const formatliTarih = tarih.toISOString().slice(0, 16);
    setHedefTarih(formatliTarih);
    setEtkinlikAdi(isim);
  };

  return (
    <div className="min-h-screen bg-teal-50/50 pt-32 pb-12 px-4">
      <div className="max-w-5xl mx-auto">
        
        {/* Başlık */}
        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-2">
            Kaç Gün Kaldı?
          </h1>
          <p className="text-slate-500 max-w-2xl mx-auto">
            Beklediğiniz o özel güne, tatile veya sınava ne kadar zaman kaldığını saniyesi saniyesine takip edin.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* --- SOL TARA: AYARLAR (Cols-5) --- */}
          <div className="lg:col-span-5 bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-teal-100">
            
            {/* Etkinlik Adı */}
            <div className="mb-6">
              <label className="block text-sm font-bold text-slate-700 mb-2">Etkinlik Adı</label>
              <input
                type="text"
                placeholder="Örn: Yaz Tatili, Doğum Günüm..."
                value={etkinlikAdi}
                onChange={(e) => setEtkinlikAdi(e.target.value)}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-400 transition-all"
              />
            </div>

            {/* Tarih ve Saat */}
            <div className="mb-8">
              <label className="block text-sm font-bold text-slate-700 mb-2">Hedef Tarih & Saat</label>
              <input
                type="datetime-local"
                value={hedefTarih}
                onChange={(e) => setHedefTarih(e.target.value)}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-600 focus:outline-none focus:ring-2 focus:ring-teal-400 transition-all cursor-pointer"
              />
            </div>

            {/* Hızlı Seçim Butonları */}
            <div className="grid grid-cols-3 gap-2">
                <button onClick={() => hazirTarihSec("yilbasi")} className="p-3 bg-red-50 text-red-600 rounded-xl text-xs font-bold border border-red-100 hover:bg-red-100 transition-colors flex flex-col items-center gap-1">
                    <span className="text-xl">🎄</span> Yeni Yıl
                </button>
                <button onClick={() => hazirTarihSec("yaz")} className="p-3 bg-orange-50 text-orange-600 rounded-xl text-xs font-bold border border-orange-100 hover:bg-orange-100 transition-colors flex flex-col items-center gap-1">
                    <span className="text-xl">☀️</span> Tatil
                </button>
                <button onClick={() => hazirTarihSec("sevgililer")} className="p-3 bg-pink-50 text-pink-600 rounded-xl text-xs font-bold border border-pink-100 hover:bg-pink-100 transition-colors flex flex-col items-center gap-1">
                    <span className="text-xl">❤️</span> 14 Şubat
                </button>
            </div>

          </div>

          {/* --- SAĞ TARA: SAYAÇ (Cols-7) --- */}
          <div className="lg:col-span-7 space-y-6">
            
            {kalan ? (
                <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                    
                    {/* Ana Kart */}
                    <div className={`bg-white rounded-3xl shadow-2xl border p-8 text-center relative overflow-hidden transition-all ${kalan.bitti ? 'border-emerald-200 shadow-emerald-200' : 'border-teal-100 shadow-teal-200'}`}>
                        
                        {kalan.bitti ? (
                            // BİTİŞ EKRANI
                            <div className="py-10 animate-bounce">
                                <div className="text-6xl mb-4">🎉</div>
                                <h2 className="text-3xl md:text-4xl font-black text-emerald-600 mb-2">SÜRE DOLDU!</h2>
                                <p className="text-slate-500 font-medium text-lg">
                                    {etkinlikAdi || "Etkinlik"} zamanı geldi çattı!
                                </p>
                            </div>
                        ) : (
                            // SAYAÇ EKRANI
                            <>
                                <h3 className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-6">
                                    {etkinlikAdi ? etkinlikAdi + " İçin Kalan Süre" : "Geri Sayım"}
                                </h3>

                                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                                    {/* Gün */}
                                    <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                                        <div className="text-3xl md:text-5xl font-black text-teal-600">{kalan.gun}</div>
                                        <div className="text-xs font-bold text-slate-400 uppercase mt-1">Gün</div>
                                    </div>
                                    {/* Saat */}
                                    <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                                        <div className="text-3xl md:text-5xl font-black text-slate-700">{kalan.saat}</div>
                                        <div className="text-xs font-bold text-slate-400 uppercase mt-1">Saat</div>
                                    </div>
                                    {/* Dakika */}
                                    <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                                        <div className="text-3xl md:text-5xl font-black text-slate-700">{kalan.dakika}</div>
                                        <div className="text-xs font-bold text-slate-400 uppercase mt-1">Dakika</div>
                                    </div>
                                    {/* Saniye (Canlı Renk) */}
                                    <div className="bg-teal-600 p-4 rounded-2xl shadow-lg shadow-teal-600/30 text-white transform scale-105">
                                        <div className="text-3xl md:text-5xl font-black">{kalan.saniye}</div>
                                        <div className="text-xs font-bold text-teal-200 uppercase mt-1">Saniye</div>
                                    </div>
                                </div>

                                <div className="text-sm text-slate-400 font-medium">
                                    Zaman akıp gidiyor... ⏳
                                </div>
                            </>
                        )}
                        
                        {/* Arkaplan Süsleri */}
                        <div className="absolute top-0 right-0 w-40 h-40 bg-teal-400 opacity-5 rounded-full blur-3xl -mr-10 -mt-10"></div>
                        <div className="absolute bottom-0 left-0 w-40 h-40 bg-blue-400 opacity-5 rounded-full blur-3xl -ml-10 -mb-10"></div>
                    </div>

                    {/* Motivasyon Kartı */}
                    {!kalan.bitti && (
                        <div className="bg-indigo-600 text-white p-6 rounded-2xl shadow-lg mt-6 flex items-center gap-4 relative overflow-hidden">
                            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center text-2xl flex-shrink-0">
                                🚀
                            </div>
                            <div className="relative z-10">
                                <h4 className="font-bold text-lg">Beklemeye Değer!</h4>
                                <p className="text-indigo-100 text-sm">
                                    Güzel günler çabuk geçer derler ama beklenen günler gelmek bilmez. Sabret, az kaldı!
                                </p>
                            </div>
                            <div className="absolute right-[-20px] bottom-[-20px] text-8xl opacity-10 rotate-12">⏳</div>
                        </div>
                    )}
                </div>
            ) : (
                <div className="bg-white rounded-3xl border-2 border-dashed border-teal-200 p-12 flex flex-col items-center justify-center text-center opacity-70 min-h-[400px]">
                    <div className="w-24 h-24 bg-teal-50 rounded-full flex items-center justify-center mb-6 text-4xl animate-pulse">
                        ⏱️
                    </div>
                    <h3 className="text-xl font-bold text-slate-700 mb-2">Geri Sayımı Başlat</h3>
                    <p className="text-slate-400 text-sm max-w-xs mx-auto">
                        Hedeflediğin tarihi seç, zamanın nasıl eridiğini izle.
                    </p>
                </div>
            )}

          </div>

        </div>

      </div>
    </div>
  );
}