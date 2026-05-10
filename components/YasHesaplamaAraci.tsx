"use client";

import { useState } from "react";

export default function YasHesaplamaAraci() {
  // --- STATE'LER ---
  const [dogumTarihi, setDogumTarihi] = useState("");
  const [sonuc, setSonuc] = useState<any>(null);

  // --- HESAPLAMA MOTORU ---
  const hesapla = () => {
    if (!dogumTarihi) return;

    const bugun = new Date();
    const dogum = new Date(dogumTarihi);

    if (dogum > bugun) {
      alert("Gelecekten geliyor olamazsın! 😉 Lütfen geçerli bir tarih gir.");
      return;
    }

    // 1. Tam Yaş (Yıl - Ay - Gün)
    let yasYil = bugun.getFullYear() - dogum.getFullYear();
    let yasAy = bugun.getMonth() - dogum.getMonth();
    let yasGun = bugun.getDate() - dogum.getDate();

    if (yasGun < 0) {
      yasAy--;
      const oncekiAy = new Date(bugun.getFullYear(), bugun.getMonth(), 0);
      yasGun += oncekiAy.getDate();
    }

    if (yasAy < 0) {
      yasYil--;
      yasAy += 12;
    }

    // 2. Toplam Gün Sayısı
    const farkMs = bugun.getTime() - dogum.getTime();
    const toplamGun = Math.floor(farkMs / (1000 * 60 * 60 * 24));
    const toplamSaat = Math.floor(farkMs / (1000 * 60 * 60));

    // 3. Sonraki Doğum Günü Geri Sayım
    const buYilDogumGunu = new Date(bugun.getFullYear(), dogum.getMonth(), dogum.getDate());
    let sonrakiDogumGunu = buYilDogumGunu;
    
    if (bugun > buYilDogumGunu) {
        sonrakiDogumGunu = new Date(bugun.getFullYear() + 1, dogum.getMonth(), dogum.getDate());
    }

    const kalanMs = sonrakiDogumGunu.getTime() - bugun.getTime();
    const kalanGun = Math.ceil(kalanMs / (1000 * 60 * 60 * 24));

    // 4. Burç Bulma
    const burc = burcBul(dogum);

    setSonuc({
      yil: yasYil,
      ay: yasAy,
      gun: yasGun,
      toplamGun: formatNumber(toplamGun),
      toplamSaat: formatNumber(toplamSaat),
      kalanGun: kalanGun,
      burc: burc,
      dogumGunuMu: yasAy === 0 && yasGun === 0
    });
  };

  // Burç Hesaplama Yardımcısı
  const burcBul = (tarih: Date) => {
    const gun = tarih.getDate();
    const ay = tarih.getMonth() + 1;

    if ((ay === 3 && gun >= 21) || (ay === 4 && gun <= 20)) return { ad: "Koç", icon: "♈" };
    if ((ay === 4 && gun >= 21) || (ay === 5 && gun <= 20)) return { ad: "Boğa", icon: "♉" };
    if ((ay === 5 && gun >= 21) || (ay === 6 && gun <= 21)) return { ad: "İkizler", icon: "♊" };
    if ((ay === 6 && gun >= 22) || (ay === 7 && gun <= 22)) return { ad: "Yengeç", icon: "♋" };
    if ((ay === 7 && gun >= 23) || (ay === 8 && gun <= 22)) return { ad: "Aslan", icon: "♌" };
    if ((ay === 8 && gun >= 23) || (ay === 9 && gun <= 22)) return { ad: "Başak", icon: "♍" };
    if ((ay === 9 && gun >= 23) || (ay === 10 && gun <= 22)) return { ad: "Terazi", icon: "♎" };
    if ((ay === 10 && gun >= 23) || (ay === 11 && gun <= 21)) return { ad: "Akrep", icon: "♏" };
    if ((ay === 11 && gun >= 22) || (ay === 12 && gun <= 21)) return { ad: "Yay", icon: "♐" };
    if ((ay === 12 && gun >= 22) || (ay === 1 && gun <= 19)) return { ad: "Oğlak", icon: "♑" };
    if ((ay === 1 && gun >= 20) || (ay === 2 && gun <= 18)) return { ad: "Kova", icon: "♒" };
    return { ad: "Balık", icon: "♓" };
  };

  const formatNumber = (num: number) => {
    return new Intl.NumberFormat("tr-TR").format(num);
  };

  return (
    <div className="min-h-screen bg-violet-50/50 pt-32 pb-12 px-4">
      <div className="max-w-5xl mx-auto">
        
        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-2">
            Yaş Hesaplama
          </h1>
          <p className="text-slate-500 max-w-2xl mx-auto">
            Doğum tarihinizi girin; tam yaşınızı, hayatta geçirdiğiniz süreyi ve bir sonraki doğum gününüze kaç gün kaldığını öğrenin.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* --- SOL TARAF: GİRİŞ FORMU --- */}
          <div className="lg:col-span-5 bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-violet-100">
            
            <div className="mb-8">
              <label className="block text-sm font-bold text-slate-700 mb-2">Doğum Tarihiniz</label>
              <div className="relative">
                <input
                  type="date"
                  value={dogumTarihi}
                  onChange={(e) => setDogumTarihi(e.target.value)}
                  className="w-full px-4 py-4 bg-violet-50 border border-violet-200 rounded-xl text-slate-700 font-medium focus:ring-2 focus:ring-violet-400 focus:border-violet-400 focus:outline-none cursor-pointer text-lg"
                />
              </div>
            </div>

            <button
                onClick={hesapla}
                disabled={!dogumTarihi}
                className="w-full py-4 bg-violet-600 hover:bg-violet-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-bold text-lg rounded-xl shadow-lg shadow-violet-600/30 transition-all flex items-center justify-center gap-2"
            >
                <i className="fa-solid fa-cake-candles"></i>
                HESAPLA
            </button>

            <div className="mt-8 text-center opacity-50">
                <div className="text-6xl animate-bounce">🎈</div>
            </div>

          </div>

          {/* --- SAĞ TARAF: SONUÇ KARTI --- */}
          <div className="lg:col-span-7 space-y-6">
            
            {sonuc ? (
                <div className="animate-in fade-in slide-in-from-right-4 duration-500">
                    
                    {sonuc.dogumGunuMu && (
                        <div className="bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500 text-white p-4 rounded-2xl text-center mb-6 animate-pulse shadow-lg">
                            <h3 className="text-xl font-bold">🎂 İYİ Kİ DOĞDUN! 🎂</h3>
                            <p className="text-sm opacity-90">Bugün senin günün, mutlu yıllar!</p>
                        </div>
                    )}

                    <div className="bg-white rounded-3xl shadow-xl shadow-violet-200 border border-violet-100 p-8 text-center relative overflow-hidden">
                        <h3 className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-4">Şu Anki Yaşınız</h3>
                        
                        <div className="flex justify-center items-end gap-2 mb-2">
                            <span className="text-7xl md:text-8xl font-black text-violet-600 tracking-tighter line-height-1">
                                {sonuc.yil}
                            </span>
                            <span className="text-2xl font-bold text-slate-400 mb-4">Yaş</span>
                        </div>

                        <div className="flex justify-center gap-2 text-slate-500 font-medium bg-slate-50 inline-block px-4 py-2 rounded-full mx-auto">
                            <span>{sonuc.ay} Ay</span>
                            <span className="text-slate-300">•</span>
                            <span>{sonuc.gun} Gün</span>
                        </div>

                        <div className="absolute top-0 right-0 w-32 h-32 bg-violet-500 opacity-10 rounded-full blur-3xl -mr-10 -mt-10"></div>
                        <div className="absolute bottom-0 left-0 w-32 h-32 bg-fuchsia-500 opacity-10 rounded-full blur-3xl -ml-10 -mb-10"></div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
                        
                        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm relative overflow-hidden">
                            <div className="relative z-10">
                                <div className="text-xs text-slate-400 font-bold uppercase mb-1">Doğum Gününe Kalan</div>
                                <div className="text-3xl font-black text-fuchsia-500 mb-1">{sonuc.kalanGun} Gün</div>
                                <div className="w-full bg-slate-100 h-1.5 rounded-full mt-2">
                                    <div className="bg-fuchsia-400 h-1.5 rounded-full" style={{ width: `${((365-sonuc.kalanGun)/365)*100}%` }}></div>
                                </div>
                            </div>
                            <div className="absolute right-2 bottom-2 text-4xl opacity-10">🎁</div>
                        </div>

                        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm relative overflow-hidden flex items-center justify-between">
                            <div>
                                <div className="text-xs text-slate-400 font-bold uppercase mb-1">Burcunuz</div>
                                <div className="text-2xl font-black text-indigo-600">{sonuc.burc.ad}</div>
                            </div>
                            <div className="text-5xl">{sonuc.burc.icon}</div>
                        </div>

                        <div className="bg-indigo-50 p-6 rounded-2xl border border-indigo-100 col-span-1 sm:col-span-2 text-center">
                            <div className="text-xs text-indigo-400 font-bold uppercase mb-1">Dünyada Geçirdiğiniz Süre</div>
                            <div className="text-2xl md:text-3xl font-black text-indigo-900">
                                {sonuc.toplamGun} Gün 
                                <span className="text-base font-normal text-indigo-600 opacity-60 ml-2">({sonuc.toplamSaat} Saat)</span>
                            </div>
                        </div>

                    </div>
                </div>
            ) : (
                <div className="bg-white rounded-3xl border-2 border-dashed border-violet-200 p-12 flex flex-col items-center justify-center text-center opacity-70 h-full min-h-[400px]">
                    <div className="w-24 h-24 bg-violet-50 rounded-full flex items-center justify-center mb-6 text-4xl animate-pulse">
                        📅
                    </div>
                    <h3 className="text-xl font-bold text-slate-700 mb-2">Zamanı Hesapla</h3>
                    <p className="text-slate-400 text-sm max-w-xs mx-auto">
                        Doğum tarihini seçip hesapla butonuna bas, geçen zamanın detaylarını gör.
                    </p>
                </div>
            )}

          </div>

        </div>

      </div>
    </div>
  );
}