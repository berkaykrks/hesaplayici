"use client";

import { useState, useEffect } from "react";
import { getDynamicSeo } from "@/lib/seo";

export async function generateMetadata() {
  return await getDynamicSeo("/not-hesaplama", {
    title: "Not Ortalaması Hesaplama - Takdir Teşekkür Hesapla",
    description: "E-Okul uyumlu takdir teşekkür hesaplama robotu. Dönem sonu not ortalamanızı ve belge durumunuzu öğrenin.",
    keywords: ["not hesaplama", "takdir teşekkür hesaplama", "ortalama hesaplama", "karne notu"]
  });
}

export default function NotHesaplama() {
  // --- STATE'LER ---
  const [mod, setMod] = useState<"universite" | "lise">("universite");
  
  // Üniversite Dersleri State
  const [uniDersler, setUniDersler] = useState([
    { id: 1, ad: "Matematik", kredi: 4, harf: "AA" },
    { id: 2, ad: "Fizik", kredi: 3, harf: "BB" },
    { id: 3, ad: "Programlama", kredi: 5, harf: "BA" },
    { id: 4, ad: "İngilizce", kredi: 2, harf: "CB" },
  ]);

  // Lise Dersleri State
  const [liseDersler, setLiseDersler] = useState([
    { id: 1, ad: "Türkçe", saat: 5, puan: 85 },
    { id: 2, ad: "Matematik", saat: 6, puan: 90 },
    { id: 3, ad: "Tarih", saat: 2, puan: 75 },
    { id: 4, ad: "Coğrafya", saat: 2, puan: 80 },
  ]);

  const [sonuc, setSonuc] = useState<any>(null);

  // --- ÜNİVERSİTE NOT DEĞERLERİ (4.00'lük Sistem) ---
  const harfNotlari: Record<string, number> = {
    "AA": 4.00, "BA": 3.50, "BB": 3.00, "CB": 2.50,
    "CC": 2.00, "DC": 1.50, "DD": 1.00, "FD": 0.50, "FF": 0.00
  };

  // --- HESAPLAMA MOTORU ---
  const hesapla = () => {
    if (mod === "universite") {
      // Üniversite Hesabı: (Kredi * Harf Notu Katsayısı) Toplamı / Toplam Kredi
      let toplamPuan = 0;
      let toplamKredi = 0;

      uniDersler.forEach(ders => {
        const notDegeri = harfNotlari[ders.harf];
        const kredi = parseFloat(ders.kredi.toString());
        if (!isNaN(notDegeri) && !isNaN(kredi)) {
            toplamPuan += notDegeri * kredi;
            toplamKredi += kredi;
        }
      });

      const ortalama = toplamKredi > 0 ? (toplamPuan / toplamKredi) : 0;
      setSonuc({
        ortalama: ortalama.toFixed(2),
        toplamKredi: toplamKredi,
        mesaj: ortalama >= 3.0 ? "Harika gidiyorsun! Onur Belgesi alabilirsin. 🎓" : 
               ortalama >= 2.0 ? "Tebrikler, dersleri geçtin. 👍" : "Dikkat! Ortalaman kritik seviyede. ⚠️"
      });

    } else {
      // Lise Hesabı: (Puan * Ders Saati) Toplamı / Toplam Saat
      let toplamAgirlikliPuan = 0;
      let toplamSaat = 0;
      let zayifVar = false;

      liseDersler.forEach(ders => {
        const puan = parseFloat(ders.puan.toString());
        const saat = parseFloat(ders.saat.toString());
        
        if (!isNaN(puan) && !isNaN(saat)) {
            toplamAgirlikliPuan += puan * saat;
            toplamSaat += saat;
            if (puan < 50) zayifVar = true;
        }
      });

      const ortalama = toplamSaat > 0 ? (toplamAgirlikliPuan / toplamSaat) : 0;
      
      // Belge Durumu
      let belge = "Belge Yok";
      let renk = "text-slate-500";
      
      if (!zayifVar) {
          if (ortalama >= 85) { belge = "Takdir Belgesi 🏆"; renk = "text-emerald-600"; }
          else if (ortalama >= 70) { belge = "Teşekkür Belgesi 📜"; renk = "text-blue-600"; }
      } else {
          belge = "Zayıf Ders Var (Belge Alınamaz)";
          renk = "text-rose-600";
      }

      setSonuc({
        ortalama: ortalama.toFixed(2),
        toplamSaat: toplamSaat,
        belge: belge,
        belgeRenk: renk
      });
    }
  };

  // --- DİNAMİK İŞLEMLER ---
  const dersEkle = () => {
    const yeniId = Date.now();
    if (mod === "universite") {
        setUniDersler([...uniDersler, { id: yeniId, ad: "", kredi: 3, harf: "CC" }]);
    } else {
        setLiseDersler([...liseDersler, { id: yeniId, ad: "", saat: 2, puan: 0 }]);
    }
  };

  const dersSil = (id: number) => {
    if (mod === "universite") {
        if (uniDersler.length > 1) setUniDersler(uniDersler.filter(d => d.id !== id));
    } else {
        if (liseDersler.length > 1) setLiseDersler(liseDersler.filter(d => d.id !== id));
    }
  };

  // Veri değişiminde State güncelleme
  const guncelle = (id: number, field: string, value: any) => {
    if (mod === "universite") {
        const yeniListe = uniDersler.map(d => d.id === id ? { ...d, [field]: value } : d);
        setUniDersler(yeniListe);
    } else {
        const yeniListe = liseDersler.map(d => d.id === id ? { ...d, [field]: value } : d);
        setLiseDersler(yeniListe);
    }
  };

  // Mod değişince sonucu sıfırla
  useEffect(() => { setSonuc(null); }, [mod]);

  return (
    <div className="min-h-screen bg-indigo-50/50 pt-32 pb-12 px-4">
      <div className="max-w-4xl mx-auto">
        
        {/* Başlık */}
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-2">
            Not Ortalaması Hesaplama
          </h1>
          <p className="text-slate-500">
            İster Üniversite (Vize/Final) ister Lise (e-Okul) notlarınızı kolayca hesaplayın.
          </p>
        </div>

        {/* Mod Seçimi (Tab) */}
        <div className="flex justify-center mb-8">
            <div className="bg-white p-1 rounded-2xl border border-indigo-100 shadow-sm flex">
                <button 
                    onClick={() => setMod("universite")}
                    className={`px-6 py-3 rounded-xl font-bold text-sm transition-all flex items-center gap-2 ${mod === "universite" ? "bg-indigo-600 text-white shadow-md" : "text-slate-500 hover:bg-slate-50"}`}
                >
                    <i className="fa-solid fa-graduation-cap"></i> Üniversite
                </button>
                <button 
                    onClick={() => setMod("lise")}
                    className={`px-6 py-3 rounded-xl font-bold text-sm transition-all flex items-center gap-2 ${mod === "lise" ? "bg-indigo-600 text-white shadow-md" : "text-slate-500 hover:bg-slate-50"}`}
                >
                    <i className="fa-solid fa-school"></i> Lise (e-Okul)
                </button>
            </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* --- SOL TARA: DERS LİSTESİ (Cols-7) --- */}
          <div className="lg:col-span-7 bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-indigo-100">
            
            {/* Tablo Başlıkları */}
            <div className="grid grid-cols-12 gap-2 mb-4 text-xs font-bold text-slate-400 uppercase">
                <div className="col-span-5">Ders Adı</div>
                <div className="col-span-3 text-center">{mod === "universite" ? "Kredi/AKTS" : "Ders Saati"}</div>
                <div className="col-span-3 text-center">{mod === "universite" ? "Harf Notu" : "Puan (0-100)"}</div>
                <div className="col-span-1"></div>
            </div>

            {/* Ders Satırları */}
            <div className="space-y-3">
                {(mod === "universite" ? uniDersler : liseDersler).map((ders: any) => (
                    <div key={ders.id} className="grid grid-cols-12 gap-2 items-center">
                        {/* Ders Adı */}
                        <div className="col-span-5">
                            <input 
                                type="text" 
                                placeholder="Ders Adı"
                                value={ders.ad}
                                onChange={(e) => guncelle(ders.id, "ad", e.target.value)}
                                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm font-bold text-slate-800 focus:outline-none focus:border-indigo-400"
                            />
                        </div>

                        {/* Kredi / Saat */}
                        <div className="col-span-3">
                            <input 
                                type="number" 
                                value={mod === "universite" ? ders.kredi : ders.saat}
                                onChange={(e) => guncelle(ders.id, mod === "universite" ? "kredi" : "saat", parseFloat(e.target.value))}
                                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm font-bold text-center text-slate-800 focus:outline-none focus:border-indigo-400"
                            />
                        </div>

                        {/* Not Değeri */}
                        <div className="col-span-3">
                            {mod === "universite" ? (
                                <select 
                                    value={ders.harf}
                                    onChange={(e) => guncelle(ders.id, "harf", e.target.value)}
                                    className="w-full px-2 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm font-bold text-center text-slate-800 focus:outline-none focus:border-indigo-400 cursor-pointer appearance-none"
                                >
                                    {Object.keys(harfNotlari).map(h => <option key={h} value={h}>{h}</option>)}
                                </select>
                            ) : (
                                <input 
                                    type="number" 
                                    placeholder="85"
                                    max="100"
                                    value={ders.puan}
                                    onChange={(e) => guncelle(ders.id, "puan", parseFloat(e.target.value))}
                                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm font-bold text-center text-slate-800 focus:outline-none focus:border-indigo-400"
                                />
                            )}
                        </div>

                        {/* Sil Butonu */}
                        <div className="col-span-1 text-center">
                            <button 
                                onClick={() => dersSil(ders.id)}
                                className="w-8 h-8 rounded-full bg-slate-100 text-slate-400 hover:bg-rose-100 hover:text-rose-500 transition-colors flex items-center justify-center"
                            >
                                <i className="fa-solid fa-trash-can text-xs"></i>
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {/* Ekle / Hesapla Butonları */}
            <div className="mt-6 flex gap-3">
                <button 
                    onClick={dersEkle}
                    className="px-4 py-3 bg-indigo-50 text-indigo-600 rounded-xl font-bold text-sm hover:bg-indigo-100 transition-colors flex items-center gap-2"
                >
                    <i className="fa-solid fa-plus"></i> Ders Ekle
                </button>
                <button 
                    onClick={hesapla}
                    className="flex-1 px-4 py-3 bg-indigo-600 text-white rounded-xl font-bold text-sm hover:bg-indigo-700 shadow-lg shadow-indigo-600/30 transition-all flex items-center justify-center gap-2"
                >
                    <i className="fa-solid fa-calculator"></i> HESAPLA
                </button>
            </div>

          </div>

          {/* --- SAĞ TARA: SONUÇ KARTI (Cols-5) --- */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className={`bg-white p-8 rounded-3xl shadow-xl shadow-indigo-100 border border-indigo-100 relative overflow-hidden transition-all duration-300 ${sonuc ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-60'}`}>
                {/* Dekor */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-600 rounded-full blur-[60px] opacity-20 -mr-10 -mt-10"></div>
                
                <div className="relative z-10 text-center">
                    <h3 className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-4">
                        {mod === "universite" ? "Dönem Ortalaması (GNO)" : "Yıl Sonu Puanı"}
                    </h3>
                    
                    <div className="flex justify-center items-center gap-3 mb-6">
                        <span className="text-6xl font-black text-indigo-600 tracking-tight">
                            {sonuc ? sonuc.ortalama : "--"}
                        </span>
                        {mod === "lise" && <span className="text-xl font-bold text-slate-300">/ 100</span>}
                        {mod === "universite" && <span className="text-xl font-bold text-slate-300">/ 4.00</span>}
                    </div>

                    {/* Üniversite Mesajı */}
                    {mod === "universite" && sonuc && (
                        <div className="bg-indigo-50 p-4 rounded-2xl text-indigo-800 text-sm font-medium">
                            {sonuc.mesaj}
                        </div>
                    )}

                    {/* Lise Belge Durumu */}
                    {mod === "lise" && sonuc && (
                        <div className={`p-4 rounded-2xl text-lg font-bold border-2 border-dashed ${sonuc.belgeRenk === 'text-emerald-600' ? 'bg-emerald-50 border-emerald-200 text-emerald-600' : sonuc.belgeRenk === 'text-blue-600' ? 'bg-blue-50 border-blue-200 text-blue-600' : 'bg-slate-50 border-slate-200 text-slate-500'}`}>
                            {sonuc.belge}
                        </div>
                    )}
                </div>
            </div>

            {/* Bilgi Kartı */}
            <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100 text-sm text-slate-500">
                <h4 className="font-bold text-slate-800 mb-2">Nasıl Hesaplanır?</h4>
                {mod === "universite" ? (
                    <p>
                        Dönem ortalaması (ANO), her dersin <strong>kredi sayısı</strong> ile <strong>harf notu katsayısının</strong> (AA=4.00 gibi) çarpılıp, toplam krediye bölünmesiyle bulunur.
                    </p>
                ) : (
                    <p>
                        Lise ortalaması, her dersin <strong>haftalık ders saati</strong> ile <strong>dönem puanının</strong> çarpılıp, toplam haftalık ders saatine bölünmesiyle ağırlıklı olarak hesaplanır.
                    </p>
                )}
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}