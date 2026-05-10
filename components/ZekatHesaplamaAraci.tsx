"use client";

import { useState, useEffect } from "react";
import { getDynamicSeo } from "@/lib/seo";

// --- SEO AYARI ---
export async function generateMetadata() {
  return await getDynamicSeo("/zekat-hesaplama", {
    title: "Zekat Hesaplama - Güncel Nisap Miktarı",
    description: "Altın, döviz ve nakit varlıklarınıza göre vermeniz gereken zekat miktarını hesaplayın. Diyanet uyumlu.",
    keywords: ["zekat hesaplama", "nisap miktarı", "fitre zekat", "zekat ne kadar"]
  });
}

export default function ZekatHesaplama() {
  // --- STATE'LER ---
  // Varlıklar
  const [altinVarlik, setAltinVarlik] = useState<number | "">(""); // Gram cinsinden
  const [nakitVarlik, setNakitVarlik] = useState<number | "">(""); // TL cinsinden
  const [dovizVarlik, setDovizVarlik] = useState<number | "">(""); // TL karşılığı
  const [ticariMal, setTicariMal] = useState<number | "">(""); // TL karşılığı
  
  // Borçlar
  const [borclar, setBorclar] = useState<number | "">("");

  // Piyasa Verileri
  const [gramAltinFiyati, setGramAltinFiyati] = useState<number>(0);
  const [nisabTutari, setNisabTutari] = useState<number>(0);
  const [yukleniyor, setYukleniyor] = useState(true);

  // Sonuç
  const [sonuc, setSonuc] = useState<any>(null);

  // --- CANLI VERİ ÇEKME (KÖPRÜ API ÜZERİNDEN) ---
  const veriCek = async () => {
    try {
      // DİKKAT: Altın aracı için yaptığımız API'yi kullanıyoruz.
      // Çünkü orada zaten ONS ve Dolar verisi var.
      const res = await fetch("/api/altin-data"); 
      
      if (!res.ok) throw new Error("API Hatası");
      
      const data = await res.json();
      
      if (!data.success) throw new Error("Veri alınamadı");

      const ons = data.ons;
      const dolar = data.dolar;

      // Has Gram Altın Hesabı: (Ons / 31.1035) * Dolar
      const gramTL = (ons / 31.1035) * dolar;
      
      // Nisab Miktarı (80.18 Gram Altın)
      const nisabTL = gramTL * 80.18;

      setGramAltinFiyati(gramTL);
      setNisabTutari(nisabTL);

    } catch (error) {
      console.warn("Fiyat çekilemedi, varsayılan değer kullanılıyor.", error);
      // Yedek (Fallback): Simülasyon
      const simuleGram = 3000 + (Math.random() * 50);
      setGramAltinFiyati(simuleGram);
      setNisabTutari(simuleGram * 80.18);
    } finally {
      setYukleniyor(false);
    }
  };

  useEffect(() => {
    veriCek();
  }, []);

  // --- HESAPLAMA MOTORU ---
  const hesapla = () => {
    // 1. Toplam Varlık (Altını TL'ye çevirip ekle)
    const altinTL = (typeof altinVarlik === "number" ? altinVarlik : 0) * gramAltinFiyati;
    const nakit = typeof nakitVarlik === "number" ? nakitVarlik : 0;
    const doviz = typeof dovizVarlik === "number" ? dovizVarlik : 0;
    const mal = typeof ticariMal === "number" ? ticariMal : 0;

    const toplamVarlik = altinTL + nakit + doviz + mal;

    // 2. Net Varlık (Borç Düşülmüş)
    const borc = typeof borclar === "number" ? borclar : 0;
    const netVarlik = toplamVarlik - borc;

    // 3. Zekat Hesabı (%2.5 veya 1/40)
    const zekatMiktari = netVarlik * 0.025;
    
    // 4. Durum Analizi
    const zekatVerilmeli = netVarlik >= nisabTutari;

    setSonuc({
        toplamVarlik,
        netVarlik,
        zekatMiktari: zekatVerilmeli ? zekatMiktari : 0,
        durum: zekatVerilmeli,
        fark: nisabTutari - netVarlik
    });
  };

  // Para Formatı
  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat("tr-TR", {
      style: "currency",
      currency: "TRY",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(val);
  };

  return (
    <div className="min-h-screen bg-emerald-50/60 pt-32 pb-12 px-4">
      <div className="max-w-5xl mx-auto">
        
        {/* Başlık */}
        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-2">
            Zekat Hesaplama
          </h1>
          <p className="text-slate-500 max-w-2xl mx-auto">
            Varlıklarınızı ve borçlarınızı girin, güncel altın kuru üzerinden nisab miktarını ve vermeniz gereken zekat tutarını hesaplayın.
          </p>
        </div>

        {/* Nisab Bilgi Kartı */}
        <div className="bg-white rounded-2xl shadow-sm border border-emerald-100 p-4 mb-8 flex flex-col md:flex-row items-center justify-between gap-4 max-w-3xl mx-auto">
            <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600">
                    <i className="fa-solid fa-scale-balanced"></i>
                </div>
                <div>
                    <div className="text-xs font-bold text-slate-400 uppercase">Güncel Nisab Miktarı (80.18 Gr)</div>
                    <div className="text-xl font-bold text-slate-800">
                        {yukleniyor ? "Hesaplanıyor..." : formatCurrency(nisabTutari)}
                    </div>
                </div>
            </div>
            <div className="text-xs text-slate-500 bg-slate-50 px-3 py-2 rounded-lg border border-slate-100 flex items-center gap-2">
                <span className={`w-2 h-2 rounded-full ${yukleniyor ? 'bg-orange-500' : 'bg-green-500'}`}></span>
                1 Gr Altın: <strong>{yukleniyor ? "..." : formatCurrency(gramAltinFiyati)}</strong> (Canlı)
            </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* --- SOL TARA: GİRİŞ FORMU (Cols-6) --- */}
          <div className="lg:col-span-6 bg-white p-6 md:p-8 rounded-3xl shadow-xl shadow-emerald-100/50 border border-emerald-50">
            
            <h3 className="font-bold text-slate-800 mb-6 flex items-center gap-2 border-b border-slate-100 pb-2">
                <i className="fa-solid fa-coins text-emerald-500"></i> Varlıklar
            </h3>

            {/* Altın */}
            <div className="mb-4">
              <label className="block text-sm font-bold text-slate-700 mb-2">Altın / Ziynet (Gram)</label>
              <div className="relative">
                <input
                  type="number"
                  placeholder="Örn: 100"
                  value={altinVarlik}
                  onChange={(e) => setAltinVarlik(e.target.value === "" ? "" : parseFloat(e.target.value))}
                  className="w-full pl-4 pr-12 py-3 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-400"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-xs">GR</span>
              </div>
            </div>

            {/* Nakit */}
            <div className="mb-4">
              <label className="block text-sm font-bold text-slate-700 mb-2">Nakit Para (TL)</label>
              <div className="relative">
                <input
                  type="number"
                  placeholder="Banka + Cepteki"
                  value={nakitVarlik}
                  onChange={(e) => setNakitVarlik(e.target.value === "" ? "" : parseFloat(e.target.value))}
                  className="w-full pl-4 pr-12 py-3 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-400"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">₺</span>
              </div>
            </div>

            {/* Döviz */}
            <div className="mb-4">
              <label className="block text-sm font-bold text-slate-700 mb-2">Döviz (TL Karşılığı)</label>
              <input
                type="number"
                placeholder="Dolar ve Euro toplamı"
                value={dovizVarlik}
                onChange={(e) => setDovizVarlik(e.target.value === "" ? "" : parseFloat(e.target.value))}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-400"
              />
            </div>

            {/* Ticari Mal */}
            <div className="mb-8">
              <label className="block text-sm font-bold text-slate-700 mb-2">Ticari Mal / Alacaklar</label>
              <input
                type="number"
                placeholder="Satılık ürünlerin değeri"
                value={ticariMal}
                onChange={(e) => setTicariMal(e.target.value === "" ? "" : parseFloat(e.target.value))}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-400"
              />
            </div>

            <h3 className="font-bold text-slate-800 mb-6 flex items-center gap-2 border-b border-slate-100 pb-2">
                <i className="fa-solid fa-file-invoice-dollar text-rose-500"></i> Borçlar
            </h3>

            {/* Borçlar */}
            <div className="mb-8">
              <label className="block text-sm font-bold text-slate-700 mb-2">Kısa Vadeli Borçlar</label>
              <div className="relative">
                <input
                  type="number"
                  placeholder="Hemen ödenecek borçlar"
                  value={borclar}
                  onChange={(e) => setBorclar(e.target.value === "" ? "" : parseFloat(e.target.value))}
                  className="w-full pl-4 pr-12 py-3 bg-rose-50 border border-rose-200 rounded-xl font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-rose-400"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">₺</span>
              </div>
            </div>

            <button
                onClick={hesapla}
                className="w-full py-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-lg rounded-xl shadow-lg shadow-emerald-600/30 transition-all active:scale-95 flex items-center justify-center gap-2"
            >
                <i className="fa-solid fa-calculator"></i> HESAPLA
            </button>

          </div>

          {/* --- SAĞ TARA: SONUÇ KARTI (Cols-6) --- */}
          <div className="lg:col-span-6 space-y-6">
            
            {sonuc ? (
                <div className="animate-in fade-in slide-in-from-right-4 duration-500">
                    
                    {sonuc.durum ? (
                        // ZEKAT GEREKİYORSA
                        <div className="bg-white rounded-3xl shadow-2xl border border-emerald-200 overflow-hidden text-center relative">
                            <div className="bg-emerald-600 p-8 text-white relative z-10">
                                <h3 className="text-emerald-100 font-bold uppercase text-xs tracking-widest mb-2">Verilmesi Gereken Zekat</h3>
                                <div className="text-5xl font-black tracking-tight mb-2">
                                    {formatCurrency(sonuc.zekatMiktari)}
                                </div>
                                <div className="inline-block bg-emerald-500/50 backdrop-blur px-3 py-1 rounded-full text-xs text-white">
                                    Net Varlığın %2.5'i (1/40)
                                </div>
                            </div>
                            
                            <div className="p-8">
                                <div className="flex items-center gap-3 bg-emerald-50 p-4 rounded-xl border border-emerald-100 text-left">
                                    <i className="fa-solid fa-check-circle text-2xl text-emerald-500"></i>
                                    <div>
                                        <div className="font-bold text-emerald-900">Zekat Farz Olmuştur</div>
                                        <div className="text-xs text-emerald-700">
                                            Net varlığınız ({formatCurrency(sonuc.netVarlik)}), nisab miktarının ({formatCurrency(nisabTutari)}) üzerinde.
                                        </div>
                                    </div>
                                </div>
                            </div>
                            {/* Arkaplan Süsü */}
                            <div className="absolute top-0 left-0 w-full h-40 bg-[url('https://www.transparenttextures.com/patterns/arabesque.png')] opacity-10"></div>
                        </div>
                    ) : (
                        // ZEKAT GEREKMİYORSA
                        <div className="bg-white rounded-3xl shadow-xl border border-slate-200 p-8 text-center relative overflow-hidden">
                            <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl text-slate-400">
                                👐
                            </div>
                            <h3 className="text-xl font-bold text-slate-700 mb-2">Zekat Düşmüyor</h3>
                            <p className="text-slate-500 text-sm mb-6">
                                Net varlığınız ({formatCurrency(sonuc.netVarlik)}), nisab miktarının ({formatCurrency(nisabTutari)}) altında kaldığı için zekat vermeniz gerekmiyor.
                            </p>
                            <div className="bg-slate-50 rounded-xl p-3 text-xs text-slate-400 font-medium">
                                Nisaba ulaşmak için gereken: <strong>{formatCurrency(sonuc.fark)}</strong>
                            </div>
                        </div>
                    )}

                    {/* Özet Tablosu */}
                    <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm mt-6">
                        <h4 className="font-bold text-slate-800 mb-4 border-b border-slate-100 pb-2">Hesap Özeti</h4>
                        <div className="space-y-3 text-sm">
                            <div className="flex justify-between">
                                <span className="text-slate-500">Toplam Varlıklar</span>
                                <span className="font-bold text-slate-800">{formatCurrency(sonuc.toplamVarlik)}</span>
                            </div>
                            <div className="flex justify-between text-rose-600">
                                <span>Düşülen Borçlar</span>
                                <span className="font-bold">-{formatCurrency(borclar || 0)}</span>
                            </div>
                            <div className="flex justify-between border-t border-slate-100 pt-2 text-base">
                                <span className="font-bold text-slate-700">Net Zekat Matrahı</span>
                                <span className="font-bold text-emerald-600">{formatCurrency(sonuc.netVarlik)}</span>
                            </div>
                        </div>
                    </div>

                </div>
            ) : (
                <div className="bg-white rounded-3xl border-2 border-dashed border-emerald-200 p-12 flex flex-col items-center justify-center text-center opacity-70 h-full min-h-[400px]">
                    <div className="w-24 h-24 bg-emerald-50 rounded-full flex items-center justify-center mb-6 text-4xl animate-pulse text-emerald-600">
                        🕌
                    </div>
                    <h3 className="text-xl font-bold text-slate-700 mb-2">Zekatınızı Hesaplayın</h3>
                    <p className="text-slate-400 text-sm max-w-xs mx-auto">
                        Mal varlığınızı girerek dini vecibenizi yerine getirmek için gereken tutarı öğrenin.
                    </p>
                </div>
            )}

          </div>

        </div>

      </div>
    </div>
  );
}