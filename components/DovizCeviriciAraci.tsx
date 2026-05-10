"use client";

import { useState, useEffect } from "react";
import { getDynamicSeo } from "@/lib/seo";

export async function generateMetadata() {
  return await getDynamicSeo("/doviz-cevirici", {
    title: "Canlı Döviz Kurları ve Çevirici - Dolar, Euro",
    description: "Güncel döviz kurları ile anlık çeviri yapın. Dolar, Euro, Sterlin ve diğer para birimlerinin TL karşılığını hesaplayın.",
    keywords: ["döviz çevirici", "dolar kuru", "euro ne kadar", "döviz hesaplama"]
  });
}

export default function DovizCevirici() {
  // --- STATE'LER ---
  const [miktar, setMiktar] = useState<number | "">("");
  const [kaynakPara, setKaynakPara] = useState("USD");
  const [hedefPara, setHedefPara] = useState("TRY");
  const [kur, setKur] = useState<number | null>(null);
  const [yukleniyor, setYukleniyor] = useState(false);
  const [sonGuncelleme, setSonGuncelleme] = useState("");

  // Popüler Para Birimleri Listesi
  const paraBirimleri = [
    { code: "TRY", name: "Türk Lirası", flag: "🇹🇷" },
    { code: "USD", name: "ABD Doları", flag: "🇺🇸" },
    { code: "EUR", name: "Euro", flag: "🇪🇺" },
    { code: "GBP", name: "İngiliz Sterlini", flag: "🇬🇧" },
    { code: "CHF", name: "İsviçre Frangı", flag: "🇨🇭" },
    { code: "CAD", name: "Kanada Doları", flag: "🇨🇦" },
    { code: "JPY", name: "Japon Yeni", flag: "🇯🇵" },
    { code: "SAR", name: "Suudi Arabistan Riyali", flag: "🇸🇦" },
    { code: "AZN", name: "Azerbaycan Manatı", flag: "🇦🇿" },
  ];

  // --- API'DEN VERİ ÇEKME ---
  const veriCek = async () => {
    setYukleniyor(true);
    try {
      // Ücretsiz ve Key istemeyen açık kaynak API
      const res = await fetch(`https://api.exchangerate-api.com/v4/latest/${kaynakPara}`);
      const data = await res.json();
      
      const guncelKur = data.rates[hedefPara];
      setKur(guncelKur);
      
      // Tarih formatlama
      const tarih = new Date(data.date).toLocaleDateString("tr-TR");
      setSonGuncelleme(tarih);
      
    } catch (error) {
      console.error("Döviz verisi çekilemedi:", error);
      alert("Kur bilgileri alınırken bir hata oluştu. Lütfen internet bağlantınızı kontrol edin.");
    } finally {
      setYukleniyor(false);
    }
  };

  // Kaynak veya Hedef değiştiğinde yeniden çek
  useEffect(() => {
    veriCek();
  }, [kaynakPara, hedefPara]);

  // Swap (Yer Değiştirme) Fonksiyonu
  const yerDegistir = () => {
    const gecici = kaynakPara;
    setKaynakPara(hedefPara);
    setHedefPara(gecici);
  };

  // Sonuç Hesaplama
  const sonuc = typeof miktar === "number" && kur ? miktar * kur : 0;

  // Para Formatı
  const formatCurrency = (value: number, currency: string) => {
    return new Intl.NumberFormat("tr-TR", {
      style: "currency",
      currency: currency,
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value);
  };

  return (
    <div className="min-h-screen bg-slate-50 pt-32 pb-12 px-4">
      <div className="max-w-5xl mx-auto">
        
        {/* Başlık */}
        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-2">
            Canlı Döviz Çevirici
          </h1>
          <p className="text-slate-500 max-w-2xl mx-auto">
            Dünya genelindeki güncel kurlarla anlık çeviri yapın. Veriler uluslararası piyasalardan canlı alınmaktadır.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* --- SOL TARA: ÇEVİRİCİ KARTI (Cols-7) --- */}
          <div className="lg:col-span-7 bg-white p-6 md:p-8 rounded-3xl shadow-xl shadow-slate-200/60 border border-slate-100 relative">
            
            {/* Tutar Girişi */}
            <div className="mb-6">
              <label className="block text-sm font-bold text-slate-700 mb-2">Miktar</label>
              <input
                type="number"
                placeholder="100"
                value={miktar}
                onChange={(e) => setMiktar(e.target.value === "" ? "" : parseFloat(e.target.value))}
                className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-2xl font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all placeholder:text-slate-300"
              />
            </div>

            {/* Seçim Alanları (Yan Yana) */}
            <div className="flex flex-col md:flex-row gap-4 items-center mb-8">
                
                {/* Kaynak Para */}
                <div className="w-full relative">
                    <label className="block text-xs font-bold text-slate-400 mb-1 ml-1">KAYNAK</label>
                    <select
                        value={kaynakPara}
                        onChange={(e) => setKaynakPara(e.target.value)}
                        className="w-full pl-10 pr-8 py-3 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-700 appearance-none cursor-pointer focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    >
                        {paraBirimleri.map((p) => (
                            <option key={p.code} value={p.code}>{p.code} - {p.name}</option>
                        ))}
                    </select>
                    {/* Bayrak İkonu (Basit Emoji) */}
                    <span className="absolute left-3 top-[2.2rem] -translate-y-1/2 text-xl">
                        {paraBirimleri.find(p => p.code === kaynakPara)?.flag}
                    </span>
                    <i className="fa-solid fa-chevron-down absolute right-4 top-[2.2rem] -translate-y-1/2 text-slate-400 pointer-events-none"></i>
                </div>

                {/* Değiştir Butonu */}
                <button 
                    onClick={yerDegistir}
                    className="w-12 h-12 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all shadow-sm border border-blue-100 mt-4 md:mt-0 flex-shrink-0"
                >
                    <i className="fa-solid fa-arrow-right-arrow-left"></i>
                </button>

                {/* Hedef Para */}
                <div className="w-full relative">
                    <label className="block text-xs font-bold text-slate-400 mb-1 ml-1">HEDEF</label>
                    <select
                        value={hedefPara}
                        onChange={(e) => setHedefPara(e.target.value)}
                        className="w-full pl-10 pr-8 py-3 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-700 appearance-none cursor-pointer focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    >
                        {paraBirimleri.map((p) => (
                            <option key={p.code} value={p.code}>{p.code} - {p.name}</option>
                        ))}
                    </select>
                    <span className="absolute left-3 top-[2.2rem] -translate-y-1/2 text-xl">
                        {paraBirimleri.find(p => p.code === hedefPara)?.flag}
                    </span>
                    <i className="fa-solid fa-chevron-down absolute right-4 top-[2.2rem] -translate-y-1/2 text-slate-400 pointer-events-none"></i>
                </div>
            </div>

            {/* Sonuç Alanı */}
            <div className="bg-slate-900 text-white p-6 rounded-2xl relative overflow-hidden">
                <div className="relative z-10">
                    <div className="text-slate-400 text-sm font-medium mb-1">Hesaplanan Tutar</div>
                    <div className="text-4xl md:text-5xl font-extrabold tracking-tight">
                        {yukleniyor ? (
                            <span className="animate-pulse opacity-50">Hesaplanıyor...</span>
                        ) : (
                            formatCurrency(sonuc, hedefPara).replace(hedefPara, "").trim()
                        )} 
                        <span className="text-2xl text-blue-400 ml-2 font-bold">{hedefPara}</span>
                    </div>
                    
                    <div className="mt-4 text-sm text-slate-500">
                        1 {kaynakPara} = {kur} {hedefPara}
                    </div>
                    
                    <div className="absolute top-4 right-4 text-[10px] text-slate-600 bg-slate-800 px-2 py-1 rounded">
                        Güncelleme: {sonGuncelleme}
                    </div>
                </div>

                {/* Arkaplan Süsü */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600 rounded-full blur-[60px] opacity-20 -mr-10 -mt-10"></div>
            </div>

          </div>

          {/* --- SAĞ TARA: BİLGİ VE POPÜLER KURLAR (Cols-5) --- */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Bilgi Kutusu */}
            <div className="bg-blue-50 border border-blue-100 p-6 rounded-3xl">
                <h3 className="text-blue-900 font-bold text-lg mb-2 flex items-center gap-2">
                    <i className="fa-solid fa-circle-info"></i> Canlı Veri Hakkında
                </h3>
                <p className="text-blue-700/80 text-sm leading-relaxed">
                    Kurlar, uluslararası finans piyasalarından anlık olarak çekilmektedir. Banka gişe kurları ile piyasa kurları arasında küçük farklılıklar (makas aralığı) olabilir.
                </p>
            </div>

            {/* Küçük İpucu */}
            <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
                <h4 className="font-bold text-slate-900 mb-4">Sıkça Yapılan İşlemler</h4>
                <div className="space-y-2">
                    <button onClick={() => {setKaynakPara("USD"); setHedefPara("TRY")}} className="w-full flex items-center justify-between p-3 rounded-xl bg-slate-50 hover:bg-blue-50 hover:text-blue-600 transition-colors group">
                        <span className="font-medium text-slate-600 group-hover:text-blue-600">USD <i className="fa-solid fa-arrow-right mx-1 text-xs text-slate-400"></i> TRY</span>
                        <i className="fa-solid fa-chevron-right text-xs text-slate-300"></i>
                    </button>
                    <button onClick={() => {setKaynakPara("EUR"); setHedefPara("TRY")}} className="w-full flex items-center justify-between p-3 rounded-xl bg-slate-50 hover:bg-blue-50 hover:text-blue-600 transition-colors group">
                        <span className="font-medium text-slate-600 group-hover:text-blue-600">EUR <i className="fa-solid fa-arrow-right mx-1 text-xs text-slate-400"></i> TRY</span>
                        <i className="fa-solid fa-chevron-right text-xs text-slate-300"></i>
                    </button>
                    <button onClick={() => {setKaynakPara("EUR"); setHedefPara("USD")}} className="w-full flex items-center justify-between p-3 rounded-xl bg-slate-50 hover:bg-blue-50 hover:text-blue-600 transition-colors group">
                        <span className="font-medium text-slate-600 group-hover:text-blue-600">EUR <i className="fa-solid fa-arrow-right mx-1 text-xs text-slate-400"></i> USD</span>
                        <i className="fa-solid fa-chevron-right text-xs text-slate-300"></i>
                    </button>
                </div>
            </div>

          </div>

        </div>

        {/* SEO Metni */}
        <div className="mt-16 border-t border-slate-200 pt-10">
             <h2 className="text-2xl font-bold text-slate-900 mb-4">Döviz Çevirici Nasıl Çalışır?</h2>
             <p className="text-slate-500">
                HesapPro döviz çevirici aracı, seçtiğiniz iki para birimi arasındaki çapraz kuru hesaplar. USD (Dolar), EUR (Euro), GBP (Sterlin) ve diğer majör para birimlerini anlık olarak Türk Lirasına veya birbirine çevirebilirsiniz. Veriler her sayfa yenilendiğinde güncellenir.
             </p>
        </div>

      </div>
    </div>
  );
}