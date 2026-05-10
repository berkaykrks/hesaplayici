"use client";

import { useState, useEffect } from "react";

// --- DÜZELTME: Bu bileşeni dışarı aldık (Artık inputtan atmaz!) ---
const DersSatiri = ({ dersKey, veri, setDersler }: any) => (
  <div className="flex items-center justify-between p-3 bg-white border border-slate-100 rounded-xl hover:border-orange-200 transition-colors">
    <div className="flex items-center gap-3 w-1/3">
      <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm ${
        veri.katsayi === 4 ? 'bg-orange-100 text-orange-700' : 'bg-blue-100 text-blue-700'
      }`}>
        {veri.katsayi}x
      </div>
      <div>
        <div className="font-bold text-slate-700 text-sm md:text-base">{veri.ad}</div>
        <div className="text-[10px] text-slate-400 font-bold">{veri.soru} Soru</div>
      </div>
    </div>
    
    <div className="flex items-center gap-2">
      <div className="flex flex-col items-center">
        <span className="text-[10px] text-slate-400 font-bold mb-1">Doğru</span>
        <input
          type="number"
          min="0"
          max={veri.soru}
          className="w-12 h-10 text-center border border-slate-200 rounded-lg font-bold text-emerald-600 focus:outline-none focus:border-orange-400 focus:ring-1 focus:ring-orange-400"
          value={veri.d || ""}
          onChange={(e) => {
            const val = Math.min(parseInt(e.target.value) || 0, veri.soru);
            setDersler((prev: any) => ({ ...prev, [dersKey]: { ...prev[dersKey], d: val } }));
          }}
        />
      </div>
      <div className="flex flex-col items-center">
        <span className="text-[10px] text-slate-400 font-bold mb-1">Yanlış</span>
        <input
          type="number"
          min="0"
          max={veri.soru}
          className="w-12 h-10 text-center border border-slate-200 rounded-lg font-bold text-rose-500 focus:outline-none focus:border-orange-400 focus:ring-1 focus:ring-orange-400"
          value={veri.y || ""}
          onChange={(e) => {
             const val = Math.min(parseInt(e.target.value) || 0, veri.soru);
             setDersler((prev: any) => ({ ...prev, [dersKey]: { ...prev[dersKey], y: val } }));
          }}
        />
      </div>
      <div className="flex flex-col items-center w-14">
        <span className="text-[10px] text-slate-400 font-bold mb-1">Net</span>
        <div className="w-full h-10 flex items-center justify-center bg-slate-100 rounded-lg font-bold text-slate-700 text-sm">
          {veri.net.toFixed(2)}
        </div>
      </div>
    </div>
  </div>
);

export default function LgsHesaplama() {
  // --- STATE'LER ---
  const [dersler, setDersler] = useState({
    turkce: { d: 0, y: 0, net: 0, soru: 20, katsayi: 4, ad: "Türkçe" },
    matematik: { d: 0, y: 0, net: 0, soru: 20, katsayi: 4, ad: "Matematik" },
    fen: { d: 0, y: 0, net: 0, soru: 20, katsayi: 4, ad: "Fen Bilimleri" },
    inkilap: { d: 0, y: 0, net: 0, soru: 10, katsayi: 1, ad: "İnkılap Tarihi" },
    din: { d: 0, y: 0, net: 0, soru: 10, katsayi: 1, ad: "Din Kültürü" },
    ingilizce: { d: 0, y: 0, net: 0, soru: 10, katsayi: 1, ad: "Yabancı Dil" },
  });

  const [sonuc, setSonuc] = useState<any>(null);

  // --- NET HESAPLAMA MOTORU (Otomatik) ---
  useEffect(() => {
    const yeniDersler = { ...dersler };
    let degisiklikVar = false;

    Object.keys(yeniDersler).forEach((key) => {
      const ders = yeniDersler[key as keyof typeof dersler];
      // 3 Yanlış 1 Doğruyu Götürür Kuralı
      const hesaplananNet = ders.d - (ders.y / 3);
      // Net 0'ın altına düşemez
      const finalNet = hesaplananNet < 0 ? 0 : hesaplananNet;
      
      if (ders.net !== finalNet) {
        ders.net = finalNet;
        degisiklikVar = true;
      }
    });

    if (degisiklikVar) setDersler(yeniDersler);
  }, [
    dersler.turkce.d, dersler.turkce.y,
    dersler.matematik.d, dersler.matematik.y,
    dersler.fen.d, dersler.fen.y,
    dersler.inkilap.d, dersler.inkilap.y,
    dersler.din.d, dersler.din.y,
    dersler.ingilizce.d, dersler.ingilizce.y
  ]);

  // --- PUAN HESAPLAMA ---
  const hesapla = () => {
    // 2025 MEB Katsayı Simülasyonu
    const tabanPuan = 194.76;
    
    const puan = tabanPuan + 
                 (dersler.turkce.net * 3.65) +
                 (dersler.matematik.net * 4.95) + 
                 (dersler.fen.net * 4.05) +
                 (dersler.inkilap.net * 1.65) +
                 (dersler.din.net * 1.70) +
                 (dersler.ingilizce.net * 1.55);

    // Puan 500'ü geçemez
    const finalPuan = puan > 500 ? 500 : puan;

    const toplamNet = Object.values(dersler).reduce((acc, curr) => acc + curr.net, 0);

    setSonuc({
      puan: finalPuan.toFixed(4),
      toplamNet: toplamNet.toFixed(2),
      yuzdelik: tahminYuzdelik(finalPuan)
    });
  };

  // Basit Yüzdelik Dilim Tahmini (Simülasyon)
  const tahminYuzdelik = (puan: number) => {
      if (puan >= 490) return "0.01 - 0.5";
      if (puan >= 470) return "0.5 - 2.0";
      if (puan >= 450) return "2.0 - 5.0";
      if (puan >= 400) return "5.0 - 15.0";
      if (puan >= 350) return "15.0 - 30.0";
      return "30+";
  };

  return (
    <div className="min-h-screen bg-orange-50/30 pt-32 pb-12 px-4">
      <div className="max-w-5xl mx-auto">
        
        {/* Başlık */}
        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-2">
            LGS Puan Hesaplama <span className="text-orange-600">(2025)</span>
          </h1>
          <p className="text-slate-500 max-w-2xl mx-auto">
            Doğru ve yanlış sayılarınızı girin, MEB katsayılarına göre LGS puanınızı ve yüzdelik diliminizi hesaplayın.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* --- SOL TARA: GİRİŞ FORMU (Cols-7) --- */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Sözel Bölüm */}
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200">
                <div className="flex items-center gap-2 mb-4">
                    <span className="w-3 h-8 bg-blue-500 rounded-full"></span>
                    <h3 className="font-bold text-lg text-slate-800">Sözel Bölüm</h3>
                </div>
                <div className="space-y-3">
                    <DersSatiri dersKey="turkce" veri={dersler.turkce} setDersler={setDersler} />
                    <DersSatiri dersKey="inkilap" veri={dersler.inkilap} setDersler={setDersler} />
                    <DersSatiri dersKey="din" veri={dersler.din} setDersler={setDersler} />
                    <DersSatiri dersKey="ingilizce" veri={dersler.ingilizce} setDersler={setDersler} />
                </div>
            </div>

            {/* Sayısal Bölüm */}
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200">
                <div className="flex items-center gap-2 mb-4">
                    <span className="w-3 h-8 bg-orange-500 rounded-full"></span>
                    <h3 className="font-bold text-lg text-slate-800">Sayısal Bölüm</h3>
                </div>
                <div className="space-y-3">
                    <DersSatiri dersKey="matematik" veri={dersler.matematik} setDersler={setDersler} />
                    <DersSatiri dersKey="fen" veri={dersler.fen} setDersler={setDersler} />
                </div>
            </div>

            <button
                onClick={hesapla}
                className="w-full py-4 bg-slate-900 hover:bg-slate-800 text-white font-bold text-lg rounded-2xl shadow-xl shadow-slate-900/20 transition-all active:scale-95 flex items-center justify-center gap-2"
            >
                <i className="fa-solid fa-calculator"></i>
                PUAN HESAPLA
            </button>

          </div>

          {/* --- SAĞ TARA: SONUÇ KARTI (Cols-5) --- */}
          <div className="lg:col-span-5 space-y-6 sticky top-32">
            
            {sonuc ? (
                <div className="bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden animate-in fade-in slide-in-from-right-4 duration-500">
                    
                    <div className="bg-gradient-to-br from-orange-500 to-red-500 p-8 text-white text-center relative overflow-hidden">
                        <div className="relative z-10">
                            <h3 className="text-orange-100 text-xs font-bold uppercase tracking-widest mb-2">Tahmini LGS Puanı</h3>
                            <div className="text-6xl font-black tracking-tighter mb-1">
                                {sonuc.puan}
                            </div>
                            <div className="inline-block bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-white mb-4">
                                Toplam Net: {sonuc.toplamNet}
                            </div>
                        </div>
                        {/* Arkaplan Süsü */}
                        <div className="absolute top-0 right-0 w-40 h-40 bg-white opacity-10 rounded-full blur-3xl -mr-10 -mt-10"></div>
                    </div>

                    <div className="p-6">
                        <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200 mb-6 text-center">
                            <div className="text-xs text-slate-400 font-bold uppercase mb-1">Tahmini Yüzdelik Dilim</div>
                            <div className="text-2xl font-bold text-slate-800">
                                %{sonuc.yuzdelik}
                            </div>
                            <div className="text-[10px] text-slate-400 mt-1">
                                *Önceki yılların verilerine göre yaklaşık değerdir.
                            </div>
                        </div>

                        <div className="space-y-3">
                            <div className="flex justify-between items-center text-sm border-b border-slate-100 pb-2">
                                <span className="text-slate-500">Türkçe Neti</span>
                                <span className="font-bold text-slate-800">{dersler.turkce.net}</span>
                            </div>
                            <div className="flex justify-between items-center text-sm border-b border-slate-100 pb-2">
                                <span className="text-slate-500">Matematik Neti</span>
                                <span className="font-bold text-slate-800">{dersler.matematik.net}</span>
                            </div>
                            <div className="flex justify-between items-center text-sm pb-2">
                                <span className="text-slate-500">Fen Neti</span>
                                <span className="font-bold text-slate-800">{dersler.fen.net}</span>
                            </div>
                        </div>

                    </div>
                </div>
            ) : (
                <div className="bg-white rounded-3xl border-2 border-dashed border-orange-200 p-12 flex flex-col items-center justify-center text-center opacity-70 min-h-[400px]">
                    <div className="w-24 h-24 bg-orange-50 rounded-full flex items-center justify-center mb-6 text-4xl animate-bounce">
                        🚀
                    </div>
                    <h3 className="text-xl font-bold text-slate-700 mb-2">Hedefine Odaklan!</h3>
                    <p className="text-slate-400 text-sm max-w-xs mx-auto">
                        Deneme sınavı sonuçlarını gir, hayalindeki liseye ne kadar yakın olduğunu gör.
                    </p>
                </div>
            )}

            {/* Bilgi Notu */}
            <div className="bg-blue-50 p-4 rounded-2xl text-xs text-blue-800 border border-blue-100">
                <i className="fa-solid fa-circle-info mr-2"></i>
                <strong>Bilgi:</strong> LGS'de 3 yanlış 1 doğruyu götürür. Hesaplama yapılırken standart sapma her yıl değiştiği için gerçek sınav sonucuyla ±2-5 puan fark oluşabilir.
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}