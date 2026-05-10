"use client";

import { useState, useEffect } from "react";
import ToolViewTracker from "@/components/ToolViewTracker";
import { getDynamicSeo } from "@/lib/seo";

export async function generateMetadata() {
  return await getDynamicSeo("/kredi-hesaplama", {
    title: "Kredi Hesaplama Aracı - İhtiyaç, Taşıt, Konut Kredisi",
    description: "En uygun kredi faiz oranlarıyla hesaplama yapın. Aylık taksit tutarınızı ve geri ödeme planınızı hemen oluşturun.",
    keywords: ["kredi hesaplama", "konut kredisi", "ihtiyaç kredisi", "faiz hesaplama"]
  });
}

// ... Altına sayfanın kendi kodları gelecek
export default function KrediHesaplama() {

  
  // --- STATE'LER ---
  const [krediTipi, setKrediTipi] = useState<"ihtiyac" | "konut" | "tasit">("ihtiyac");
  const [tutar, setTutar] = useState<number | "">("");
  const [faizOrani, setFaizOrani] = useState<number | "">(""); // Aylık faiz
  const [vade, setVade] = useState<number>(12);
  const [odemePlaniniGoster, setOdemePlaniniGoster] = useState(false);

  // Sonuç State'i
  const [sonuc, setSonuc] = useState({
    aylikTaksit: 0,
    toplamOdeme: 0,
    toplamFaiz: 0,
  });

  // Kredi Tipine Göre Varsayılanları Ayarla
  useEffect(() => {
    if (krediTipi === "ihtiyac") {
      setVade(12);
      if (faizOrani === "") setFaizOrani(4.19); // Örnek piyasa oranı
    } else if (krediTipi === "konut") {
      setVade(120);
      if (faizOrani === "") setFaizOrani(3.05);
    } else if (krediTipi === "tasit") {
      setVade(48);
      if (faizOrani === "") setFaizOrani(3.89);
    }
  }, [krediTipi]);

  // --- HESAPLAMA MOTORU ---
  useEffect(() => {
    if (typeof tutar === "number" && tutar > 0 && typeof faizOrani === "number" && faizOrani > 0 && vade > 0) {
      
      // Kredi Hesaplama Formülü (Banka Taksit Formülü):
      // Taksit = P * [ r(1+r)^n ] / [ (1+r)^n – 1 ]
      // P: Tutar, r: Aylık Faiz / 100, n: Vade
      
      const r = faizOrani / 100;
      const n = vade;
      
      // Üs alma işlemi (1+r)^n
      const us = Math.pow(1 + r, n);
      
      const taksit = (tutar * r * us) / (us - 1);
      const toplamOdeme = taksit * n;
      const toplamFaiz = toplamOdeme - tutar;

      setSonuc({
        aylikTaksit: taksit,
        toplamOdeme: toplamOdeme,
        toplamFaiz: toplamFaiz,
      });
    } else {
      setSonuc({ aylikTaksit: 0, toplamOdeme: 0, toplamFaiz: 0 });
    }
  }, [tutar, faizOrani, vade]);

  // Para Formatı
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("tr-TR", {
      style: "currency",
      currency: "TRY",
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
            Kredi Hesaplama
          </h1>
          <p className="text-slate-500">
            İhtiyaç, Konut ve Taşıt kredisi için aylık taksitlerinizi ve geri ödeme planınızı oluşturun.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* --- SOL TARA: GİRİŞ FORMU (Cols-5) --- */}
          <div className="lg:col-span-5 bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-slate-100">
            
            {/* Kredi Tipi Seçimi */}
            <div className="mb-6">
              <label className="block text-sm font-bold text-slate-700 mb-2">Kredi Türü</label>
              <div className="grid grid-cols-3 gap-2">
                <button 
                  onClick={() => setKrediTipi("ihtiyac")}
                  className={`py-2 px-1 rounded-xl text-sm font-bold transition-all border ${krediTipi === "ihtiyac" ? "bg-blue-600 text-white border-blue-600" : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"}`}
                >
                  <i className="fa-solid fa-wallet mr-1"></i> İhtiyaç
                </button>
                <button 
                  onClick={() => setKrediTipi("konut")}
                  className={`py-2 px-1 rounded-xl text-sm font-bold transition-all border ${krediTipi === "konut" ? "bg-blue-600 text-white border-blue-600" : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"}`}
                >
                  <i className="fa-solid fa-house mr-1"></i> Konut
                </button>
                <button 
                  onClick={() => setKrediTipi("tasit")}
                  className={`py-2 px-1 rounded-xl text-sm font-bold transition-all border ${krediTipi === "tasit" ? "bg-blue-600 text-white border-blue-600" : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"}`}
                >
                  <i className="fa-solid fa-car mr-1"></i> Taşıt
                </button>
              </div>
            </div>

            {/* Tutar Girişi */}
            <div className="mb-6">
              <label className="block text-sm font-bold text-slate-700 mb-2">
                Kredi Tutarı
              </label>
              <div className="relative group">
                <input
                  type="number"
                  placeholder="0.00"
                  value={tutar}
                  onChange={(e) => setTutar(e.target.value === "" ? "" : parseFloat(e.target.value))}
                  className="w-full pl-4 pr-12 py-4 bg-slate-50 border border-slate-200 rounded-xl text-xl font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">₺</span>
              </div>
            </div>

            {/* Faiz ve Vade Yan Yana */}
            <div className="grid grid-cols-2 gap-4 mb-6">
                
                {/* Faiz Oranı */}
                <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Faiz Oranı</label>
                    <div className="relative">
                        <input
                        type="number"
                        placeholder="4.19"
                        value={faizOrani}
                        onChange={(e) => setFaizOrani(e.target.value === "" ? "" : parseFloat(e.target.value))}
                        className="w-full pl-3 pr-8 py-3 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 font-bold">%</span>
                    </div>
                </div>

                {/* Vade (Ay) */}
                <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Vade (Ay)</label>
                    <div className="relative">
                        <input
                        type="number"
                        value={vade}
                        onChange={(e) => setVade(parseFloat(e.target.value))}
                        className="w-full pl-3 pr-8 py-3 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-xs">AY</span>
                    </div>
                </div>
            </div>

            {/* Hazır Vade Butonları */}
            <div className="flex gap-2 overflow-x-auto pb-2 mb-2">
                {[12, 24, 36, 48, 60, 120].map((v) => (
                    <button
                        key={v}
                        onClick={() => setVade(v)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap border ${vade === v ? "bg-slate-800 text-white border-slate-800" : "bg-slate-100 text-slate-500 border-slate-200 hover:bg-slate-200"}`}
                    >
                        {v} Ay
                    </button>
                ))}
            </div>

          </div>

          {/* --- SAĞ TARAF: SONUÇ KARTI (Cols-7) --- */}
          <div className="lg:col-span-7 space-y-4">
            
            {/* Büyük Sonuç Kartı */}
            <div className="bg-slate-900 text-white p-6 md:p-8 rounded-3xl shadow-xl shadow-slate-200 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-80 h-80 bg-blue-600 rounded-full blur-[100px] opacity-20 -mr-20 -mt-20"></div>
                
                <h3 className="text-lg font-medium text-slate-400 mb-8 border-b border-slate-800 pb-4">
                  Aylık Ödemeniz
                </h3>

                <div className="flex items-baseline gap-2 mb-2 relative z-10">
                    <span className="text-5xl md:text-6xl font-extrabold tracking-tight">
                        {sonuc.aylikTaksit > 0 ? formatCurrency(sonuc.aylikTaksit).replace("₺", "").trim() : "0,00"}
                    </span>
                    <span className="text-2xl text-blue-400 font-bold">₺</span>
                </div>
                <p className="text-slate-400 text-sm mb-6 relative z-10">
                    {vade} ay boyunca ödenecek sabit taksit tutarı
                </p>

                <div className="grid grid-cols-2 gap-4 mt-8 pt-6 border-t border-slate-800">
                    <div>
                        <span className="block text-xs text-slate-400 uppercase tracking-wider mb-1">Toplam Geri Ödeme</span>
                        <span className="text-xl font-bold text-white">{formatCurrency(sonuc.toplamOdeme)}</span>
                    </div>
                    <div>
                        <span className="block text-xs text-slate-400 uppercase tracking-wider mb-1">Toplam Faiz</span>
                        <span className="text-xl font-bold text-rose-400">{formatCurrency(sonuc.toplamFaiz)}</span>
                    </div>
                </div>
            </div>

            {/* Ödeme Planı Butonu */}
            {sonuc.aylikTaksit > 0 && (
                <button
                    onClick={() => setOdemePlaniniGoster(!odemePlaniniGoster)}
                    className="w-full bg-white border border-slate-200 text-slate-700 py-4 rounded-2xl font-bold hover:bg-slate-50 hover:text-blue-600 hover:border-blue-200 transition-all flex items-center justify-center gap-2 shadow-sm"
                >
                    <i className={`fa-solid ${odemePlaniniGoster ? 'fa-chevron-up' : 'fa-list-ul'}`}></i>
                    {odemePlaniniGoster ? "Ödeme Planını Gizle" : "Ödeme Planını Göster"}
                </button>
            )}

            {/* --- ÖDEME PLANI TABLOSU (Açılır/Kapanır) --- */}
            {odemePlaniniGoster && sonuc.aylikTaksit > 0 && (
                <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-lg animate-in fade-in slide-in-from-top-4 duration-500">
                    <div className="overflow-x-auto max-h-[400px] overflow-y-auto custom-scrollbar">
                        <table className="w-full text-sm text-left">
                            <thead className="text-xs text-slate-500 uppercase bg-slate-50 sticky top-0">
                                <tr>
                                    <th className="px-6 py-3">Taksit</th>
                                    <th className="px-6 py-3">Ödeme</th>
                                    <th className="px-6 py-3">Kalan Borç</th>
                                </tr>
                            </thead>
                            <tbody>
                                {Array.from({ length: vade }).map((_, i) => {
                                    const kalanTutar = sonuc.toplamOdeme - (sonuc.aylikTaksit * (i + 1));
                                    return (
                                        <tr key={i} className="border-b border-slate-100 last:border-0 hover:bg-slate-50 transition-colors">
                                            <td className="px-6 py-3 font-bold text-slate-700">{i + 1}. Ay</td>
                                            <td className="px-6 py-3 font-medium text-slate-600">{formatCurrency(sonuc.aylikTaksit)}</td>
                                            <td className="px-6 py-3 text-slate-500">
                                                {kalanTutar > 0 ? formatCurrency(kalanTutar) : "0,00 ₺"}
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

          </div>

        </div>

        {/* --- SEO METNİ --- */}
        <div className="mt-16 border-t border-slate-200 pt-10">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Kredi Hesaplama Nasıl Yapılır?</h2>
            <div className="prose prose-slate text-slate-500 max-w-none">
                <p>
                    Kredi hesaplaması yapılırken bankaların uyguladığı faiz oranı, vade sayısı ve kredi tutarı baz alınır. 
                    <strong>HesapPro</strong> kredi hesaplama aracı, "Eşit Taksitli" ödeme planına göre hesaplama yapar.
                </p>
                <ul className="list-disc pl-5 mt-2 space-y-1">
                    <li><strong>İhtiyaç Kredisi:</strong> Genellikle 12-36 ay vade ile verilir, faiz oranları vadeye göre değişebilir.</li>
                    <li><strong>Konut Kredisi:</strong> Daha uzun vadeli (120 aya kadar) ve daha düşük faizli kredilerdir.</li>
                    <li><strong>Taşıt Kredisi:</strong> Aracın kasko değerine göre limitleri belirlenen, genellikle 48 aya kadar vadeli kredilerdir.</li>
                </ul>
            </div>
        </div>

      </div>
    </div>
  );
}