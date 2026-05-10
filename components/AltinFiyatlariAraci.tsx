"use client";

import { useState, useEffect } from "react";
// import ToolViewTracker from "@/components/ToolViewTracker"; 
import { getDynamicSeo } from "@/lib/seo";

export default function AltinFiyatlari() {
  const [miktar, setMiktar] = useState<number | "">("");
  const [secilenAltin, setSecilenAltin] = useState("gram");
  
  const [gramFiyati, setGramFiyati] = useState<number | null>(null);
  const [onsFiyati, setOnsFiyati] = useState<number | null>(null);
  const [dolarKuru, setDolarKuru] = useState<number | null>(null);
  
  const [sonGuncelleme, setSonGuncelleme] = useState("");
  const [yukleniyor, setYukleniyor] = useState(true);
  const [hataVar, setHataVar] = useState(false);

  const altinTurleri: any = {
    gram: { adi: "Gram Altın (24 Ayar)", katsayi: 1.0, icon: "🥇" },
    ceyrek: { adi: "Çeyrek Altın", katsayi: 1.635, icon: "🪙" }, 
    yarim: { adi: "Yarım Altın", katsayi: 3.27, icon: "🌓" }, 
    tam: { adi: "Tam Altın (Ziynet)", katsayi: 6.54, icon: "🌕" }, 
    cumhuriyet: { adi: "Cumhuriyet (Ata)", katsayi: 6.72, icon: "🏛️" }, 
    ons: { adi: "ONS Altın ($)", katsayi: 0, icon: "⚖️" },
    resat: { adi: "Reşat Altın", katsayi: 6.78, icon: "🤴" }, 
    bilezik22: { adi: "22 Ayar Bilezik (Gr)", katsayi: 0.916, icon: "💍" },
  };

  // --- ARTIK VERİYİ KENDİ SUNUCUMUZDAN ÇEKİYORUZ ---
  const veriCek = async () => {
    try {
      // DİKKAT: Artık Binance'e değil, kendi API'mize istek atıyoruz
      const res = await fetch("/api/altin-data");
      
      if (!res.ok) throw new Error("API Hatası");
      
      const data = await res.json();

      if (!data.success) throw new Error("Veri alınamadı");

      const ons = data.ons; 
      const dolar = data.dolar; 

      // Hesaplama: (ONS / 31.1035) * Dolar
      const gramTL = (ons / 31.1035) * dolar;

      setOnsFiyati(ons);
      setDolarKuru(dolar);
      setGramFiyati(gramTL);
      
      const tarih = new Date().toLocaleTimeString("tr-TR", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
      setSonGuncelleme(tarih);
      setHataVar(false); // Yeşil ışık yak
      
    } catch (error) {
      console.warn("API erişilemedi, simülasyon modu.", error);
      simulasyonModu(); 
    } finally {
      setYukleniyor(false);
    }
  };

  // --- YEDEK MOD ---
  const simulasyonModu = () => {
    if(gramFiyati) return; 
    const randomOns = 2750 + (Math.random() * 10); 
    const randomDolar = 36.50 + (Math.random() * 0.1);
    const simuleGram = (randomOns / 31.1035) * randomDolar;
    setOnsFiyati(randomOns);
    setGramFiyati(simuleGram);
    setSonGuncelleme("Çevrimdışı Mod");
    setHataVar(true); // Turuncu ışık yak
  };

  useEffect(() => {
    veriCek();
    const interval = setInterval(veriCek, 10000); // 10 saniyede bir sunucudan güncelle
    return () => clearInterval(interval);
  }, []);

  // --- HESAPLAMALAR ---
  const hesapla = () => {
    if (!gramFiyati) return 0;
    const adet = typeof miktar === "number" ? miktar : 0; 
    if (secilenAltin === "ons") return (onsFiyati || 0) * adet;
    return gramFiyati * altinTurleri[secilenAltin].katsayi * adet;
  };

  const formatCurrency = (val: number, currency = "TRY") => {
    return new Intl.NumberFormat("tr-TR", {
      style: "currency",
      currency: currency,
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(val);
  };

  return (
    <div className="min-h-screen bg-slate-50 pt-32 pb-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-2">
            Canlı Altın Fiyatları
          </h1>
          <p className="text-slate-500 max-w-2xl mx-auto">
            Uluslararası piyasalardan saniyelik alınan ONS ve Dolar kuru ile hesaplanan en güncel altın fiyatları.
          </p>
        </div>

        {/* Ticker Alanı */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            {/* Gram */}
            <div className="bg-white p-4 rounded-2xl shadow-sm border border-yellow-100 flex items-center gap-4 relative overflow-hidden">
                <div className={`absolute right-0 top-0 w-1 h-full ${hataVar ? 'bg-orange-500' : 'bg-green-500'}`}></div>
                <div className="w-12 h-12 bg-yellow-100 text-yellow-600 rounded-xl flex items-center justify-center text-xl">🥇</div>
                <div>
                    <div className="text-xs text-slate-400 font-bold uppercase">Gram Altın</div>
                    <div className="text-xl font-bold text-slate-900">
                        {yukleniyor && !gramFiyati ? "..." : formatCurrency(gramFiyati || 0)}
                    </div>
                </div>
            </div>
            {/* Çeyrek */}
            <div className="bg-white p-4 rounded-2xl shadow-sm border border-yellow-100 flex items-center gap-4">
                <div className="w-12 h-12 bg-yellow-100 text-yellow-600 rounded-xl flex items-center justify-center text-xl">🪙</div>
                <div>
                    <div className="text-xs text-slate-400 font-bold uppercase">Çeyrek Altın</div>
                    <div className="text-xl font-bold text-slate-900">
                         {yukleniyor && !gramFiyati ? "..." : formatCurrency((gramFiyati || 0) * altinTurleri.ceyrek.katsayi)}
                    </div>
                </div>
            </div>
            {/* ONS */}
            <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200 flex items-center gap-4">
                <div className="w-12 h-12 bg-slate-100 text-slate-600 rounded-xl flex items-center justify-center text-xl">⚖️</div>
                <div>
                    <div className="text-xs text-slate-400 font-bold uppercase">ONS Altın ($)</div>
                    <div className="text-xl font-bold text-slate-900">
                        {yukleniyor && !onsFiyati ? "..." : formatCurrency(onsFiyati || 0, "USD")}
                    </div>
                </div>
            </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Sol: Hesaplayıcı */}
          <div className="lg:col-span-7 bg-white p-6 md:p-8 rounded-3xl shadow-xl shadow-slate-200/60 border border-slate-100 relative">
            <div className="flex justify-between items-center mb-6">
                <h3 className="font-bold text-slate-800 text-lg">Altın Hesaplayıcı</h3>
                <div className="flex items-center gap-2">
                    <span className={`w-2 h-2 rounded-full ${hataVar ? 'bg-orange-500' : 'bg-green-500 animate-pulse'}`}></span>
                    <span className="text-xs font-bold text-slate-500">
                        {hataVar ? 'Simülasyon' : 'Canlı Piyasa'}
                    </span>
                </div>
            </div>
            <div className="mb-6">
              <label className="block text-sm font-bold text-slate-700 mb-2">Adet / Miktar</label>
              <input
                type="number"
                placeholder="1"
                value={miktar}
                onChange={(e) => setMiktar(e.target.value === "" ? "" : parseFloat(e.target.value))}
                className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-2xl font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-yellow-500"
              />
            </div>
            <div className="mb-8">
                <label className="block text-sm font-bold text-slate-700 mb-2">Altın Türü</label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {Object.keys(altinTurleri).map((key) => (
                        <button
                            key={key}
                            onClick={() => setSecilenAltin(key)}
                            className={`p-3 rounded-xl border text-sm font-bold transition-all flex flex-col items-center gap-1 ${
                                secilenAltin === key 
                                ? "bg-yellow-50 border-yellow-500 text-yellow-700 ring-1 ring-yellow-500" 
                                : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"
                            }`}
                        >
                            <span className="text-xl">{altinTurleri[key].icon}</span>
                            <span>{altinTurleri[key].adi.split(" ")[0]}</span>
                        </button>
                    ))}
                </div>
            </div>
            <div className="bg-slate-900 text-white p-8 rounded-2xl relative overflow-hidden">
                <div className="relative z-10">
                    <div className="text-slate-400 text-sm font-medium mb-1">Toplam Tutar</div>
                    <div className="text-4xl md:text-5xl font-extrabold tracking-tight text-yellow-400">
                        {yukleniyor && !gramFiyati ? (
                            <span className="text-2xl animate-pulse">Veri alınıyor...</span>
                        ) : (
                            formatCurrency(hesapla(), secilenAltin === "ons" ? "USD" : "TRY").replace(secilenAltin === "ons" ? "USD" : "₺", "").trim()
                        )} 
                        <span className="text-2xl text-white ml-2 font-bold">{secilenAltin === "ons" ? "$" : "₺"}</span>
                    </div>
                    <div className="mt-4 flex justify-between items-center text-xs text-slate-500 border-t border-slate-800 pt-4">
                        <span>Son Güncelleme: {sonGuncelleme}</span>
                        <span>Dolar Kuru: {dolarKuru ? dolarKuru.toFixed(2) : "..."} ₺</span>
                    </div>
                </div>
                <div className="absolute top-0 right-0 w-40 h-40 bg-yellow-500 rounded-full blur-[80px] opacity-20 -mr-10 -mt-10"></div>
            </div>
          </div>

          {/* Sağ: Liste */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
                <div className="bg-slate-50 px-6 py-4 border-b border-slate-200 flex justify-between items-center">
                    <h3 className="font-bold text-slate-800">Serbest Piyasa</h3>
                    <span className="text-[10px] font-bold bg-white border border-slate-200 px-2 py-1 rounded text-slate-500">CANLI</span>
                </div>
                <div className="divide-y divide-slate-100">
                    {Object.keys(altinTurleri).filter(k => k !== 'ons').map((key) => (
                        <div key={key} className="flex justify-between items-center px-6 py-4 hover:bg-slate-50 transition-colors">
                            <div className="flex items-center gap-3">
                                <span className="text-xl bg-yellow-50 w-10 h-10 flex items-center justify-center rounded-full">
                                    {altinTurleri[key].icon}
                                </span>
                                <span className="font-medium text-slate-700 text-sm">{altinTurleri[key].adi}</span>
                            </div>
                            <span className="font-bold text-slate-900">
                                {yukleniyor && !gramFiyati ? "..." : formatCurrency(gramFiyati! * altinTurleri[key].katsayi)}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
             <div className="bg-blue-50 p-4 rounded-2xl text-xs text-blue-800 border border-blue-100">
                <i className="fa-solid fa-circle-info mr-2"></i>
                <strong>Bilgi:</strong> Fiyatlar <strong>Binance API</strong> üzerinden anlık çekilmektedir.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}