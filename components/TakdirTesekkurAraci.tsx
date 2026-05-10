"use client";

import { useState } from "react";
import { getDynamicSeo } from "@/lib/seo";

export async function generateMetadata() {
  return await getDynamicSeo("/takdir-tesekkur-hesaplama", {
    title: "Takdir Teşekkür Hesaplama - Belge Durumu Öğren",
    description: "Ders notlarınızı girerek Takdir mi yoksa Teşekkür mü alacağınızı anında öğrenin. E-Okul uyumlu hesaplama.",
    keywords: ["takdir teşekkür", "belge hesaplama", "karne hesaplama"]
  });
}

export default function TakdirTesekkur() {
  // --- STATE'LER ---
  // Varsayılan Lise Müfredatı (Örnek)
  const [dersler, setDersler] = useState([
    { id: 1, ad: "Türk Dili ve Edebiyatı", saat: 5, puan: 85 },
    { id: 2, ad: "Matematik", saat: 6, puan: 90 },
    { id: 3, ad: "Fizik", saat: 2, puan: 75 },
    { id: 4, ad: "Kimya", saat: 2, puan: 80 },
    { id: 5, ad: "Biyoloji", saat: 2, puan: 85 },
    { id: 6, ad: "Tarih", saat: 2, puan: 90 },
    { id: 7, ad: "Coğrafya", saat: 2, puan: 85 },
    { id: 8, ad: "İngilizce", saat: 4, puan: 95 },
    { id: 9, ad: "Din Kültürü", saat: 2, puan: 100 },
    { id: 10, ad: "Beden Eğitimi", saat: 2, puan: 100 },
  ]);

  const [sonuc, setSonuc] = useState<any>(null);

  // --- HESAPLAMA MOTORU ---
  const hesapla = () => {
    let toplamAgirlikliPuan = 0;
    let toplamSaat = 0;
    let zayifDersSayisi = 0;

    dersler.forEach(ders => {
      const puan = parseFloat(ders.puan.toString());
      const saat = parseFloat(ders.saat.toString());
      
      if (!isNaN(puan) && !isNaN(saat)) {
          toplamAgirlikliPuan += puan * saat;
          toplamSaat += saat;
          
          // MEB Kuralı: 50 altı not varsa belge alınamaz
          if (puan < 50) zayifDersSayisi++;
      }
    });

    if (toplamSaat === 0) return;

    const ortalama = toplamAgirlikliPuan / toplamSaat;
    
    // Belge Durumu Belirleme
    let belgeTuru = "Belge Yok";
    let renk = "slate"; // Tema rengi
    let mesaj = "Maalesef belge puanını tutturamadın.";

    if (zayifDersSayisi > 0) {
        belgeTuru = "Zayıf Ders Var";
        renk = "rose";
        mesaj = `Ortalamanız tutsa bile ${zayifDersSayisi} adet zayıf dersiniz olduğu için yönetmelik gereği belge alamazsınız.`;
    } else {
        if (ortalama >= 85) {
            belgeTuru = "Takdir Belgesi";
            renk = "emerald";
            mesaj = "Tebrikler! Üstün başarınızdan dolayı Takdir Belgesi almaya hak kazandınız. 🏆";
        } else if (ortalama >= 70) {
            belgeTuru = "Teşekkür Belgesi";
            renk = "blue";
            mesaj = "Tebrikler! Başarınızdan dolayı Teşekkür Belgesi almaya hak kazandınız. 📜";
        } else {
            belgeTuru = "Belge Yok";
            renk = "slate";
            mesaj = "Ortalamanız 70'in altında olduğu için belge alamıyorsunuz. Biraz daha gayret! 💪";
        }
    }

    setSonuc({
      ortalama: ortalama.toFixed(4), // Karne formatı genelde virgülden sonra 4 hanedir
      toplamSaat,
      belgeTuru,
      renk,
      mesaj,
      zayif: zayifDersSayisi
    });
  };

  // --- LİSTE YÖNETİMİ ---
  const dersEkle = () => {
    setDersler([...dersler, { id: Date.now(), ad: "", saat: 2, puan: 0 }]);
  };

  const dersSil = (id: number) => {
    if (dersler.length > 1) {
        setDersler(dersler.filter(d => d.id !== id));
    }
  };

  const guncelle = (id: number, alan: string, deger: any) => {
    setDersler(dersler.map(d => d.id === id ? { ...d, [alan]: deger } : d));
  };

  return (
    <div className="min-h-screen bg-indigo-50 pt-32 pb-12 px-4">
      <div className="max-w-5xl mx-auto">
        
        {/* Başlık */}
        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-2">
            Takdir & Teşekkür Hesaplama
          </h1>
          <p className="text-slate-500 max-w-2xl mx-auto">
            Ders notlarınızı girin, karne ortalamanızı ve hangi belgeyi alacağınızı MEB uyumlu sistemle öğrenin.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* --- SOL TARA: DERS LİSTESİ (Cols-7) --- */}
          <div className="lg:col-span-7 bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-indigo-100">
            
            {/* Tablo Başlıkları */}
            <div className="grid grid-cols-12 gap-3 mb-4 text-xs font-bold text-slate-400 uppercase tracking-wider">
                <div className="col-span-5">Ders Adı</div>
                <div className="col-span-3 text-center">Haftalık Saat</div>
                <div className="col-span-3 text-center">Yıl Sonu Puanı</div>
                <div className="col-span-1"></div>
            </div>

            {/* Liste */}
            <div className="space-y-3 mb-6">
                {dersler.map((ders) => (
                    <div key={ders.id} className="grid grid-cols-12 gap-3 items-center group">
                        
                        {/* Ders Adı */}
                        <div className="col-span-5">
                            <input 
                                type="text" 
                                value={ders.ad}
                                onChange={(e) => guncelle(ders.id, "ad", e.target.value)}
                                placeholder="Ders adı..."
                                className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm font-bold text-slate-800 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all"
                            />
                        </div>

                        {/* Ders Saati */}
                        <div className="col-span-3">
                            <input 
                                type="number" 
                                value={ders.saat}
                                onChange={(e) => guncelle(ders.id, "saat", parseFloat(e.target.value))}
                                className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm font-bold text-center text-slate-800 focus:outline-none focus:border-indigo-500 transition-all"
                            />
                        </div>

                        {/* Puan */}
                        <div className="col-span-3">
                            <input 
                                type="number" 
                                value={ders.puan}
                                max="100"
                                onChange={(e) => guncelle(ders.id, "puan", parseFloat(e.target.value))}
                                className={`w-full px-3 py-2.5 border rounded-lg text-sm font-bold text-center focus:outline-none transition-all ${
                                    ders.puan < 50 ? 'bg-rose-50 border-rose-300 text-rose-600' : 'bg-slate-50 border-slate-200 text-slate-800 focus:border-indigo-500'
                                }`}
                            />
                        </div>

                        {/* Sil Butonu */}
                        <div className="col-span-1 text-center opacity-50 group-hover:opacity-100 transition-opacity">
                            <button 
                                onClick={() => dersSil(ders.id)}
                                className="w-8 h-8 rounded-full hover:bg-rose-100 hover:text-rose-500 text-slate-400 flex items-center justify-center transition-colors"
                            >
                                <i className="fa-solid fa-xmark"></i>
                            </button>
                        </div>

                    </div>
                ))}
            </div>

            {/* Butonlar */}
            <div className="flex gap-3">
                <button 
                    onClick={dersEkle}
                    className="px-5 py-3 rounded-xl border-2 border-dashed border-indigo-200 text-indigo-500 font-bold text-sm hover:bg-indigo-50 hover:border-indigo-300 transition-all flex items-center gap-2"
                >
                    <i className="fa-solid fa-plus"></i> Ders Ekle
                </button>
                <button 
                    onClick={hesapla}
                    className="flex-1 px-5 py-3 rounded-xl bg-indigo-600 text-white font-bold text-lg shadow-lg shadow-indigo-600/30 hover:bg-indigo-700 hover:scale-[1.02] active:scale-95 transition-all"
                >
                    HESAPLA
                </button>
            </div>

          </div>

          {/* --- SAĞ TARA: SONUÇ & BELGE (Cols-5) --- */}
          <div className="lg:col-span-5">
            
            {sonuc ? (
                <div className="animate-in fade-in slide-in-from-bottom-6 duration-700">
                    
                    {/* Sanal Belge (Certificate UI) */}
                    <div className="bg-[#fffdf5] p-2 rounded-2xl shadow-2xl border border-slate-200 relative overflow-hidden mb-6">
                        {/* Kenar Süsleri */}
                        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-yellow-600 via-yellow-300 to-yellow-600"></div>
                        <div className="absolute bottom-0 left-0 w-full h-2 bg-gradient-to-r from-yellow-600 via-yellow-300 to-yellow-600"></div>
                        
                        <div className="border-4 border-double border-slate-200 p-6 md:p-8 text-center relative z-10 h-full flex flex-col items-center justify-center min-h-[300px]">
                            
                            {/* Belge İkonu */}
                            <div className="mb-4">
                                {sonuc.belgeTuru.includes("Takdir") ? (
                                    <img src="https://cdn-icons-png.flaticon.com/512/3135/3135768.png" className="w-20 h-20 mx-auto drop-shadow-md" alt="Takdir" />
                                ) : sonuc.belgeTuru.includes("Teşekkür") ? (
                                    <img src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png" className="w-20 h-20 mx-auto drop-shadow-md" alt="Teşekkür" />
                                ) : (
                                    <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center text-4xl text-slate-400 mx-auto">
                                        😔
                                    </div>
                                )}
                            </div>

                            <h2 className={`text-2xl font-serif font-bold mb-2 ${
                                sonuc.renk === 'emerald' ? 'text-emerald-700' : 
                                sonuc.renk === 'blue' ? 'text-blue-700' : 'text-slate-700'
                            }`}>
                                {sonuc.belgeTuru}
                            </h2>

                            <div className="text-4xl font-black text-slate-800 mb-4 font-mono tracking-tight">
                                {sonuc.ortalama}
                            </div>

                            <p className="text-sm text-slate-600 italic font-serif leading-relaxed">
                                {sonuc.mesaj}
                            </p>

                            {/* Damga / Mühür */}
                            {sonuc.belgeTuru !== "Belge Yok" && sonuc.belgeTuru !== "Zayıf Ders Var" && (
                                <div className="mt-6 opacity-80">
                                    <div className={`w-24 h-24 border-4 rounded-full flex items-center justify-center text-[10px] font-bold uppercase rotate-[-15deg] ${
                                        sonuc.renk === 'emerald' ? 'border-emerald-600 text-emerald-700' : 'border-blue-600 text-blue-700'
                                    }`}>
                                        <div className="text-center leading-tight">
                                            HesapPro<br/>Onaylandı<br/>2026
                                        </div>
                                    </div>
                                </div>
                            )}

                        </div>
                        {/* Filigran */}
                        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-9xl opacity-5 pointer-events-none">
                            🎓
                        </div>
                    </div>

                    {/* Detay Bilgisi */}
                    {sonuc.zayif > 0 && (
                        <div className="bg-rose-50 border border-rose-100 p-4 rounded-xl flex items-start gap-3">
                            <i className="fa-solid fa-triangle-exclamation text-rose-500 mt-1"></i>
                            <div className="text-sm text-rose-800">
                                <strong>Dikkat:</strong> {sonuc.zayif} adet dersinizin notu 50'nin altında olduğu için, yönetmelik gereği ortalamanız yüksek olsa bile belge alamazsınız.
                            </div>
                        </div>
                    )}

                </div>
            ) : (
                <div className="bg-white rounded-3xl border border-dashed border-indigo-200 p-12 flex flex-col items-center justify-center text-center opacity-80 h-full min-h-[400px]">
                    <div className="w-24 h-24 bg-indigo-50 rounded-full flex items-center justify-center mb-6 animate-pulse">
                        <i className="fa-solid fa-award text-4xl text-indigo-400"></i>
                    </div>
                    <h3 className="text-xl font-bold text-slate-700 mb-2">Karne Heyecanı!</h3>
                    <p className="text-slate-500 max-w-xs mx-auto">
                        Notlarınızı girip hesapla butonuna basın, Takdir mi yoksa Teşekkür mü alacağınızı hemen görün.
                    </p>
                </div>
            )}

          </div>

        </div>

      </div>
    </div>
  );
}