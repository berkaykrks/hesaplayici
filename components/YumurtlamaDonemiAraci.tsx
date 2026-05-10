"use client";

import { useState } from "react";
import { getDynamicSeo } from "@/lib/seo";

export async function generateMetadata() {
  return await getDynamicSeo("/yumurtlama-donemi", {
    title: "Yumurtlama Dönemi Hesaplama - En Doğurgan Günler",
    description: "Hamile kalmak için en uygun günleri ve yumurtlama takviminizi hesaplayın. Ovülasyon tarihi hesaplayıcı.",
    keywords: ["yumurtlama dönemi", "ovülasyon hesaplama", "doğurganlık takvimi", "hamile kalma günleri"]
  });
}

export default function YumurtlamaDonemi() {
  // --- STATE'LER ---
  const [sat, setSat] = useState(""); // Son Adet Tarihi
  const [dongu, setDongu] = useState<number>(28); // Ortalama Döngü Süresi (Gün)

  // Sonuç State
  const [sonuc, setSonuc] = useState<any>(null);

  // --- HESAPLAMA MOTORU ---
  const hesapla = () => {
    if (!sat) return;

    const satDate = new Date(sat);
    
    // Geçmiş tarih kontrolü (Çok eski tarih girilirse uyarı verilebilir ama şimdilik hesaplayalım)
    
    // 1. Bir Sonraki Adet Tarihi (Beklenen)
    // SAT + Döngü Süresi
    const sonrakiAdet = new Date(satDate);
    sonrakiAdet.setDate(satDate.getDate() + dongu);

    // 2. Yumurtlama Günü (Ovülasyon)
    // Genelde bir sonraki adetten 14 gün öncedir.
    const yumurtlamaGunu = new Date(sonrakiAdet);
    yumurtlamaGunu.setDate(sonrakiAdet.getDate() - 14);

    // 3. Doğurganlık Penceresi (Fertilite)
    // Yumurtlamadan 5 gün önce başlar, yumurtlama gününden 1 gün sonraya kadar sürer.
    const pencereBaslangic = new Date(yumurtlamaGunu);
    pencereBaslangic.setDate(yumurtlamaGunu.getDate() - 5);

    const pencereBitis = new Date(yumurtlamaGunu);
    pencereBitis.setDate(yumurtlamaGunu.getDate() + 1);

    // Tarih Formatlayıcı
    const formatDate = (date: Date) => {
        return date.toLocaleDateString("tr-TR", { day: 'numeric', month: 'long', weekday: 'long' });
    };

    const formatDateShort = (date: Date) => {
        return date.toLocaleDateString("tr-TR", { day: 'numeric', month: 'short' });
    };

    setSonuc({
        yumurtlama: formatDate(yumurtlamaGunu),
        baslangic: formatDate(pencereBaslangic),
        bitis: formatDate(pencereBitis),
        sonrakiAdet: formatDate(sonrakiAdet),
        // Takvim Görseli İçin Basit Liste
        takvim: [
            { tarih: pencereBaslangic, tip: "dusuk", label: "Başlangıç" },
            { tarih: new Date(pencereBaslangic.getTime() + 86400000), tip: "yuksek", label: "Yüksek" },
            { tarih: new Date(pencereBaslangic.getTime() + 86400000*2), tip: "yuksek", label: "Yüksek" },
            { tarih: new Date(pencereBaslangic.getTime() + 86400000*3), tip: "yuksek", label: "Yüksek" },
            { tarih: new Date(pencereBaslangic.getTime() + 86400000*4), tip: "cok-yuksek", label: "Çok Yüksek" },
            { tarih: yumurtlamaGunu, tip: "peak", label: "YUMURTLAMA" }, // Zirve
            { tarih: pencereBitis, tip: "dusuk", label: "Bitiş" },
        ],
        hesaplandi: true
    });
  };

  return (
    <div className="min-h-screen bg-purple-50/50 pt-32 pb-12 px-4">
      <div className="max-w-5xl mx-auto">
        
        {/* Başlık */}
        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-2">
            Yumurtlama Dönemi Hesaplama
          </h1>
          <p className="text-slate-500 max-w-2xl mx-auto">
            Hamile kalma şansınızın en yüksek olduğu günleri ve tahmini yumurtlama tarihinizi bilimsel takvim yöntemiyle belirleyin.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* --- SOL TARA: GİRİŞ FORMU (Cols-5) --- */}
          <div className="lg:col-span-5 bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-purple-100">
            
            {/* SAT Girişi */}
            <div className="mb-6">
              <label className="block text-sm font-bold text-slate-700 mb-2">
                Son Adet Tarihi (SAT)
              </label>
              <input
                type="date"
                value={sat}
                onChange={(e) => setSat(e.target.value)}
                className="w-full px-4 py-4 bg-purple-50/30 border border-purple-200 rounded-xl text-slate-700 font-medium focus:ring-2 focus:ring-purple-400 focus:border-purple-400 focus:outline-none cursor-pointer"
              />
              <p className="text-xs text-slate-400 mt-2">
                * Adet kanamanızın başladığı ilk gün.
              </p>
            </div>

            {/* Döngü Süresi */}
            <div className="mb-8">
                <div className="flex justify-between items-center mb-2">
                    <label className="block text-sm font-bold text-slate-700">Döngü Süresi</label>
                    <span className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded-full font-bold">{dongu} Gün</span>
                </div>
                <input 
                    type="range" 
                    min="21" 
                    max="35" 
                    step="1"
                    value={dongu} 
                    onChange={(e) => setDongu(parseInt(e.target.value))}
                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-purple-600"
                />
                <div className="flex justify-between text-xs text-slate-400 mt-2 px-1">
                    <span>21 (Kısa)</span>
                    <span className="font-bold text-purple-400">28 (Ortalama)</span>
                    <span>35 (Uzun)</span>
                </div>
            </div>

            <button
                onClick={hesapla}
                disabled={!sat}
                className="w-full py-4 bg-purple-600 hover:bg-purple-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-bold rounded-xl shadow-lg shadow-purple-600/30 transition-all flex items-center justify-center gap-2"
            >
                <i className="fa-regular fa-calendar-check"></i>
                HESAPLA
            </button>

            {/* Bilgi Kutusu */}
            <div className="mt-6 bg-white border border-purple-100 p-4 rounded-2xl flex gap-3 shadow-sm">
                <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0 text-purple-500">
                    <i className="fa-solid fa-circle-info"></i>
                </div>
                <div className="text-sm text-slate-600">
                    <strong>Bilgi:</strong> Yumurtlama, genellikle bir sonraki adet tarihinden 14 gün önce gerçekleşir. En doğurgan günler ise bu tarihten önceki 5 gündür.
                </div>
            </div>

          </div>

          {/* --- SAĞ TARA: SONUÇ KARTI (Cols-7) --- */}
          <div className="lg:col-span-7 space-y-6">
            
            {sonuc ? (
                <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    
                    {/* En Şanslı Gün Kartı */}
                    <div className="bg-gradient-to-br from-purple-600 to-fuchsia-600 rounded-3xl p-8 text-white shadow-xl shadow-purple-200 relative overflow-hidden">
                         <div className="relative z-10 text-center">
                            <h3 className="text-purple-200 uppercase text-xs font-bold tracking-widest mb-2">En Yüksek Şans (Yumurtlama)</h3>
                            <div className="text-3xl md:text-4xl font-extrabold mb-2">{sonuc.yumurtlama}</div>
                            <div className="inline-block bg-white/20 backdrop-blur-sm px-4 py-1 rounded-full text-sm">
                                ⭐ Hamilelik ihtimali en yüksek gün
                            </div>
                         </div>
                         {/* Dekor */}
                         <div className="absolute top-0 left-0 w-32 h-32 bg-white opacity-10 rounded-full blur-2xl -ml-10 -mt-10"></div>
                         <div className="absolute bottom-0 right-0 w-32 h-32 bg-fuchsia-400 opacity-20 rounded-full blur-2xl -mr-10 -mb-10"></div>
                    </div>

                    {/* Takvim Görünümü (Grid) */}
                    <div className="bg-white rounded-3xl shadow-sm border border-purple-100 p-6 md:p-8">
                        <h4 className="font-bold text-slate-800 mb-6 flex items-center gap-2">
                            <i className="fa-solid fa-calendar-days text-purple-500"></i> Doğurganlık Takvimi
                        </h4>
                        
                        <div className="space-y-3">
                            {sonuc.takvim.map((gun: any, index: number) => (
                                <div key={index} className={`flex items-center justify-between p-3 rounded-xl border transition-colors ${
                                    gun.tip === 'peak' ? 'bg-purple-50 border-purple-200' : 
                                    gun.tip === 'cok-yuksek' ? 'bg-fuchsia-50 border-fuchsia-100' : 'bg-white border-slate-100'
                                }`}>
                                    <div className="flex items-center gap-4">
                                        <div className={`w-10 h-10 rounded-lg flex flex-col items-center justify-center text-xs font-bold ${
                                            gun.tip === 'peak' ? 'bg-purple-600 text-white shadow-lg shadow-purple-300' : 
                                            'bg-slate-100 text-slate-500'
                                        }`}>
                                            <span>{gun.tarih.getDate()}</span>
                                            <span className="text-[8px] uppercase">{gun.tarih.toLocaleDateString('tr-TR', {month:'short'})}</span>
                                        </div>
                                        <div>
                                            <div className="font-bold text-slate-800 text-sm md:text-base">
                                                {gun.tarih.toLocaleDateString('tr-TR', {weekday:'long'})}
                                            </div>
                                            <div className="text-xs text-slate-400">
                                                {gun.tip === 'peak' ? 'Ovülasyon Günü' : 'Doğurganlık Penceresi'}
                                            </div>
                                        </div>
                                    </div>
                                    
                                    {/* Şans Göstergesi */}
                                    <div className="text-right">
                                        <span className={`text-xs font-bold px-3 py-1.5 rounded-full ${
                                            gun.tip === 'peak' ? 'bg-purple-100 text-purple-700' : 
                                            gun.tip === 'cok-yuksek' ? 'bg-fuchsia-100 text-fuchsia-600' :
                                            gun.tip === 'yuksek' ? 'bg-pink-50 text-pink-600' :
                                            'bg-slate-100 text-slate-500'
                                        }`}>
                                            {gun.label}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Sonraki Adet Bilgisi */}
                    <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200 text-center text-slate-500 text-sm">
                        Beklenen Sonraki Adet Tarihi: <strong className="text-slate-800">{sonuc.sonrakiAdet}</strong>
                    </div>

                </div>
            ) : (
                <div className="bg-white rounded-3xl border border-dashed border-purple-200 p-12 flex flex-col items-center justify-center text-center opacity-70 h-full min-h-[400px]">
                    <div className="w-20 h-20 bg-purple-50 rounded-full flex items-center justify-center mb-4 text-3xl animate-pulse">
                        📅
                    </div>
                    <h3 className="text-lg font-bold text-slate-600">Takviminizi Oluşturun</h3>
                    <p className="text-slate-400 max-w-xs mt-2">
                        Doğurganlık günlerinizi görmek için sol taraftan son adet tarihinizi ve döngü sürenizi girin.
                    </p>
                </div>
            )}

          </div>

        </div>

      </div>
    </div>
  );
}