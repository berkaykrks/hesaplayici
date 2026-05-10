"use client";

import { useState, useEffect } from "react";
import { getDynamicSeo } from "@/lib/seo";

export async function generateMetadata() {
  return await getDynamicSeo("/safak-sayar", {
    title: "Şafak Sayar 2026 - Askerlik Şafak Hesaplama",
    description: "Tezkere tarihinizi ve kalan şafağınızı hesaplayın. Plaka kodlarına göre şafak sayacı ve askerlik bitiş tarihi.",
    keywords: ["şafak sayar", "askerlik hesaplama", "şafak kaç", "tezkere tarihi"]
  });
}

// ... Sayfanın devamı ...

export default function SafakSayar() {
  // --- STATE'LER ---
  const [sulusTarihi, setSulusTarihi] = useState("");
  const [askerlikTipi, setAskerlikTipi] = useState<"er" | "yedek" | "bedelli">("er");
  const [izinYol, setIzinYol] = useState<number>(0); // Erken terhis sağlayan gün sayısı

  const [sonuc, setSonuc] = useState<any>(null);

  // --- İL PLAKA LİSTESİ (1-81) ---
  const sehirler: Record<number, string> = {
    1: "Adana", 2: "Adıyaman", 3: "Afyon", 4: "Ağrı", 5: "Amasya", 6: "Ankara", 7: "Antalya", 8: "Artvin", 9: "Aydın", 10: "Balıkesir",
    11: "Bilecik", 12: "Bingöl", 13: "Bitlis", 14: "Bolu", 15: "Burdur", 16: "Bursa", 17: "Çanakkale", 18: "Çankırı", 19: "Çorum", 20: "Denizli",
    21: "Diyarbakır", 22: "Edirne", 23: "Elazığ", 24: "Erzincan", 25: "Erzurum", 26: "Eskişehir", 27: "Gaziantep", 28: "Giresun", 29: "Gümüşhane", 30: "Hakkari",
    31: "Hatay", 32: "Isparta", 33: "Mersin", 34: "İstanbul", 35: "İzmir", 36: "Kars", 37: "Kastamonu", 38: "Kayseri", 39: "Kırklareli", 40: "Kırşehir",
    41: "Kocaeli", 42: "Konya", 43: "Kütahya", 44: "Malatya", 45: "Manisa", 46: "K.Maraş", 47: "Mardin", 48: "Muğla", 49: "Muş", 50: "Nevşehir",
    51: "Niğde", 52: "Ordu", 53: "Rize", 54: "Sakarya", 55: "Samsun", 56: "Siirt", 57: "Sinop", 58: "Sivas", 59: "Tekirdağ", 60: "Tokat",
    61: "Trabzon", 62: "Tunceli", 63: "Şanlıurfa", 64: "Uşak", 65: "Van", 66: "Yozgat", 67: "Zonguldak", 68: "Aksaray", 69: "Bayburt", 70: "Karaman",
    71: "Kırıkkale", 72: "Batman", 73: "Şırnak", 74: "Bartın", 75: "Ardahan", 76: "Iğdır", 77: "Yalova", 78: "Karabük", 79: "Kilis", 80: "Osmaniye", 81: "Düzce"
  };

  // --- HESAPLAMA MOTORU ---
  const hesapla = () => {
    if (!sulusTarihi) return;

    const sulusDate = new Date(sulusTarihi);
    const bugun = new Date();
    
    // Askerlik Süresi (Ay cinsinden gün hesabı)
    // Er: 6 Ay (180 gün baz alınır genelde ama net tarih ekleyelim)
    let sureGun = 0;
    
    if (askerlikTipi === "er") sureGun = 180; // 6 Ay
    else if (askerlikTipi === "yedek") sureGun = 365; // 12 Ay
    else if (askerlikTipi === "bedelli") sureGun = 28; // Değişebilir ama genelde 28-30

    // Terhis Tarihi Hesabı
    const terhisTarihi = new Date(sulusDate);
    terhisTarihi.setDate(sulusDate.getDate() + sureGun);

    // İzin/Yol düşümü (Erken terhis)
    if (izinYol > 0) {
        terhisTarihi.setDate(terhisTarihi.getDate() - izinYol);
    }

    // Şafak Hesabı (Kalan Gün)
    const farkMs = terhisTarihi.getTime() - bugun.getTime();
    let safak = Math.ceil(farkMs / (1000 * 60 * 60 * 24));

    // Eğer şafak 0 veya altındaysa bitmiş demektir
    let durumMesaji = "";
    let sehir = "";
    
    if (safak <= 0) {
        safak = 0;
        durumMesaji = "TEZKERECİ! Geçmiş olsun. 🇹🇷";
    } else {
        // İlerleme Yüzdesi
        const toplamSure = sureGun;
        const gecenSure = toplamSure - safak;
        let yuzde = (gecenSure / toplamSure) * 100;
        if(yuzde < 0) yuzde = 0;

        // Plaka Kontrolü
        if (safak <= 81) {
            sehir = sehirler[safak] || "";
            durumMesaji = `Plakalardasın! İstikamet ${sehir} 📍`;
        } else {
            durumMesaji = "Sayılı gün çabuk geçer...";
        }
    }

    setSonuc({
        safak,
        terhis: terhisTarihi.toLocaleDateString("tr-TR", { day: 'numeric', month: 'long', year: 'numeric' }),
        mesaj: durumMesaji,
        sehir: sehir,
        yuzde: safak > 0 ? ((sureGun - safak - izinYol) / sureGun) * 100 : 100
    });
  };

  return (
    <div className="min-h-screen bg-[#e8efe8] pt-32 pb-12 px-4 font-sans">
      <div className="max-w-5xl mx-auto">
        
        {/* Başlık */}
        <div className="text-center mb-10">
          <div className="inline-block p-4 rounded-full bg-[#3f533f] text-white text-3xl mb-4 shadow-lg shadow-[#3f533f]/40">
            🪖
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-[#2c3e2c] mb-2 uppercase tracking-tight">
            Şafak Sayar
          </h1>
          <p className="text-[#5c705c] max-w-2xl mx-auto font-medium">
            "Vatan sana canım feda!" Şafak kaç olursa olsun, güneş her gün doğacak.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* --- SOL TARA: GİRİŞ FORMU (Cols-5) --- */}
          <div className="lg:col-span-5 bg-white p-6 md:p-8 rounded-3xl shadow-xl shadow-[#3f533f]/10 border-t-4 border-[#3f533f]">
            
            {/* Sülüs Tarihi */}
            <div className="mb-6">
              <label className="block text-xs font-bold text-[#5c705c] uppercase tracking-wider mb-2">Sülüs Tarihi</label>
              <input
                type="date"
                value={sulusTarihi}
                onChange={(e) => setSulusTarihi(e.target.value)}
                className="w-full px-4 py-3 bg-[#f3f7f3] border border-[#dce5dc] rounded-xl text-[#2c3e2c] font-bold focus:outline-none focus:ring-2 focus:ring-[#3f533f] cursor-pointer"
              />
            </div>

            {/* Askerlik Tipi */}
            <div className="mb-6">
              <label className="block text-xs font-bold text-[#5c705c] uppercase tracking-wider mb-2">Hizmet Türü</label>
              <div className="grid grid-cols-3 gap-2">
                <button
                    onClick={() => setAskerlikTipi("er")}
                    className={`py-3 rounded-xl text-xs font-bold border-2 transition-all ${askerlikTipi === "er" ? "bg-[#3f533f] border-[#3f533f] text-white" : "bg-white border-[#dce5dc] text-[#5c705c] hover:bg-[#f3f7f3]"}`}
                >
                    Er/Erbaş<br/><span className="text-[9px] opacity-70">(6 Ay)</span>
                </button>
                <button
                    onClick={() => setAskerlikTipi("yedek")}
                    className={`py-3 rounded-xl text-xs font-bold border-2 transition-all ${askerlikTipi === "yedek" ? "bg-[#3f533f] border-[#3f533f] text-white" : "bg-white border-[#dce5dc] text-[#5c705c] hover:bg-[#f3f7f3]"}`}
                >
                    Yedek Sb.<br/><span className="text-[9px] opacity-70">(12 Ay)</span>
                </button>
                <button
                    onClick={() => setAskerlikTipi("bedelli")}
                    className={`py-3 rounded-xl text-xs font-bold border-2 transition-all ${askerlikTipi === "bedelli" ? "bg-[#3f533f] border-[#3f533f] text-white" : "bg-white border-[#dce5dc] text-[#5c705c] hover:bg-[#f3f7f3]"}`}
                >
                    Bedelli<br/><span className="text-[9px] opacity-70">(1 Ay)</span>
                </button>
              </div>
            </div>

            {/* İzin / Yol */}
            <div className="mb-8">
              <label className="block text-xs font-bold text-[#5c705c] uppercase tracking-wider mb-2">Yol / Kullanılmayan İzin (Gün)</label>
              <div className="flex items-center gap-3">
                  <input
                    type="number"
                    min="0"
                    placeholder="0"
                    value={izinYol}
                    onChange={(e) => setIzinYol(parseFloat(e.target.value) || 0)}
                    className="w-full px-4 py-3 bg-[#f3f7f3] border border-[#dce5dc] rounded-xl text-[#2c3e2c] font-bold focus:outline-none focus:ring-2 focus:ring-[#3f533f]"
                  />
                  <div className="text-xs text-[#5c705c] leading-tight w-24">
                      Şafaktan düşülecek gün sayısı.
                  </div>
              </div>
            </div>

            <button
                onClick={hesapla}
                className="w-full py-4 bg-[#3f533f] hover:bg-[#2c3e2c] text-white font-bold text-lg rounded-xl shadow-lg shadow-[#3f533f]/30 transition-all active:scale-95 flex items-center justify-center gap-2"
            >
                <i className="fa-solid fa-person-military-rifle"></i>
                ŞAFAK SORGULA
            </button>

          </div>

          {/* --- SAĞ TARA: SONUÇ KARTI (Cols-7) --- */}
          <div className="lg:col-span-7 space-y-6">
            
            {sonuc ? (
                <div className="animate-in fade-in slide-in-from-right-4 duration-500">
                    
                    {/* Ana Şafak Göstergesi (Plaka Kartı) */}
                    <div className="bg-[#2c3e2c] rounded-3xl shadow-2xl p-8 text-center relative overflow-hidden text-white border-4 border-[#3f533f]">
                        
                        {/* Kamuflaj Deseni (Süs) */}
                        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none" style={{ backgroundImage: "radial-gradient(#5c705c 2px, transparent 2px)", backgroundSize: "20px 20px" }}></div>

                        <div className="relative z-10">
                            <h3 className="text-[#a5bfa5] text-xs font-bold uppercase tracking-[0.2em] mb-4">Kalan Gün Sayısı</h3>
                            
                            {sonuc.safak > 0 ? (
                                <div className="text-[120px] leading-none font-black tracking-tighter text-white drop-shadow-lg font-mono">
                                    {sonuc.safak}
                                </div>
                            ) : (
                                <div className="py-6">
                                    <div className="text-6xl mb-2">☀️</div>
                                    <div className="text-4xl font-black text-yellow-400">GÜNEŞ DOĞDU!</div>
                                </div>
                            )}

                            {/* Şehir Göstergesi */}
                            {sonuc.sehir && (
                                <div className="mt-4 bg-white/10 backdrop-blur-sm inline-flex items-center gap-2 px-6 py-2 rounded-full border border-white/20">
                                    <span className="text-2xl">🇹🇷</span>
                                    <span className="font-bold text-xl uppercase tracking-wide">{sonuc.sehir}</span>
                                </div>
                            )}

                            <div className="mt-6 text-[#a5bfa5] font-medium text-sm">
                                "{sonuc.mesaj}"
                            </div>
                        </div>
                    </div>

                    {/* Detay Bilgileri */}
                    <div className="grid grid-cols-2 gap-4">
                        <div className="bg-white p-5 rounded-2xl shadow-sm border border-[#dce5dc]">
                            <div className="text-xs font-bold text-[#8ca08c] uppercase mb-1">Terhis Tarihi</div>
                            <div className="text-lg font-bold text-[#2c3e2c]">{sonuc.terhis}</div>
                        </div>
                        <div className="bg-white p-5 rounded-2xl shadow-sm border border-[#dce5dc]">
                            <div className="text-xs font-bold text-[#8ca08c] uppercase mb-1">Biten Askerlik</div>
                            <div className="text-lg font-bold text-[#2c3e2c]">%{sonuc.yuzde ? sonuc.yuzde.toFixed(1) : 0}</div>
                        </div>
                    </div>
                    
                    {/* Progress Bar */}
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-[#dce5dc]">
                        <div className="h-4 bg-[#f3f7f3] rounded-full overflow-hidden border border-[#dce5dc]">
                            <div 
                                className="h-full bg-gradient-to-r from-[#5c705c] to-[#3f533f] striped-bar" 
                                style={{ width: `${sonuc.yuzde}%` }}
                            ></div>
                        </div>
                        <div className="flex justify-between text-xs font-bold text-[#8ca08c] mt-2 uppercase">
                            <span>Birlığe Teslim</span>
                            <span>Özgürlük</span>
                        </div>
                    </div>

                </div>
            ) : (
                <div className="bg-white rounded-3xl border-2 border-dashed border-[#a5bfa5] p-12 flex flex-col items-center justify-center text-center opacity-70 h-full min-h-[400px]">
                    <div className="w-24 h-24 bg-[#f3f7f3] rounded-full flex items-center justify-center mb-6 text-4xl animate-pulse text-[#3f533f]">
                        🏕️
                    </div>
                    <h3 className="text-xl font-bold text-[#2c3e2c] mb-2">Şafak Kaç Asker?</h3>
                    <p className="text-[#5c705c] text-sm max-w-xs mx-auto">
                        Sülüs tarihini gir, plakalara inip inmediğini hemen öğren.
                    </p>
                </div>
            )}

          </div>

        </div>

      </div>
    </div>
  );
}