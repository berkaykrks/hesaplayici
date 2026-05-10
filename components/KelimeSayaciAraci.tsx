"use client";

import { useState, useEffect } from "react";
import { getDynamicSeo } from "@/lib/seo";

export async function generateMetadata() {
  return await getDynamicSeo("/kelime-sayaci", {
    title: "Online Kelime ve Karakter Sayacı",
    description: "Metninizdeki kelime, karakter, cümle ve paragraf sayısını anında hesaplayın. SEO uyumlu makale kontrolü için ideal.",
    keywords: ["kelime sayacı", "karakter sayacı", "kelime hesaplama", "harf sayacı"]
  });
}

export default function KelimeSayaci() {
  // --- STATE ---
  const [metin, setMetin] = useState("");
  const [istatistik, setIstatistik] = useState({
    kelime: 0,
    karakter: 0,
    bosluksuz: 0,
    paragraf: 0,
    cumle: 0,
    okumaSuresi: 0
  });
  const [yogunluk, setYogunluk] = useState<any[]>([]);

  // --- ANALİZ MOTORU ---
  useEffect(() => {
    // 1. Temel Sayımlar
    const karakter = metin.length;
    const bosluksuz = metin.replace(/\s/g, "").length;
    
    // Kelime: Boşluklara göre böl, boş elemanları temizle
    const kelimeDizisi = metin.trim().split(/\s+/).filter(w => w !== "");
    const kelime = kelimeDizisi.length;

    // Paragraf: Yeni satıra (\n) göre böl
    const paragraf = metin.split(/\n/).filter(p => p.trim() !== "").length;

    // Cümle: Noktalama işaretlerine (. ! ?) göre böl
    const cumle = metin.split(/[.!?]+/).filter(c => c.trim() !== "").length;

    // Okuma Süresi (Ortalama bir insan dakikada 200 kelime okur)
    const okumaSuresi = Math.ceil(kelime / 200);

    setIstatistik({ kelime, karakter, bosluksuz, paragraf, cumle, okumaSuresi });

    // 2. Anahtar Kelime Yoğunluğu (Keyword Density)
    if (kelime > 0) {
        const frekans: Record<string, number> = {};
        // Kelimeleri temizle (noktalama işaretlerini at, küçült)
        kelimeDizisi.forEach(k => {
            const temizKelime = k.toLowerCase().replace(/[.,!?;:()"']/g, "");
            if (temizKelime.length > 2) { // "ve", "de" gibi bağlaçları elemeye çalışalım (basit filtre)
                frekans[temizKelime] = (frekans[temizKelime] || 0) + 1;
            }
        });

        // Objeyi diziye çevir ve sırala (En çoktan aza)
        const sirali = Object.entries(frekans)
            .sort((a, b) => b[1] - a[1])
            .slice(0, 5); // İlk 5 kelime

        setYogunluk(sirali);
    } else {
        setYogunluk([]);
    }

  }, [metin]);

  // --- AKSİYONLAR ---
  const kopyala = () => {
    if(!metin) return;
    navigator.clipboard.writeText(metin);
    alert("Metin kopyalandı! 👍");
  };

  const temizle = () => {
    if(confirm("Metni tamamen silmek istediğine emin misin?")) {
        setMetin("");
    }
  };

  const ornekMetinGetir = () => {
    setMetin("Hesaplıyo, günlük hayatta ihtiyaç duyduğunuz matematiksel, finansal ve sağlıkla ilgili hesaplamaları saniyeler içinde yapabilmeniz için tasarlanmış modern bir platformdur. Kullanıcı deneyimini ön planda tutarak, karmaşık formülleri sizin için basitleştiriyoruz.");
  };

  return (
    <div className="min-h-screen bg-slate-50 pt-32 pb-12 px-4">
      <div className="max-w-6xl mx-auto">
        
        {/* Başlık */}
        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-2">
            Kelime ve Karakter Sayacı
          </h1>
          <p className="text-slate-500 max-w-2xl mx-auto">
            Metninizin uzunluğunu, kelime sayısını, okuma süresini ve anahtar kelime yoğunluğunu anında analiz edin.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* --- SOL TARA: EDİTÖR (Cols-8) --- */}
          <div className="lg:col-span-8 space-y-4">
            
            {/* Araç Çubuğu */}
            <div className="flex justify-between items-center bg-white p-2 rounded-t-2xl border-x border-t border-slate-200">
                <div className="flex gap-2">
                    <button onClick={ornekMetinGetir} className="text-xs font-bold text-blue-600 bg-blue-50 px-3 py-1.5 rounded-lg hover:bg-blue-100 transition-colors">
                        Örnek Metin
                    </button>
                </div>
                <div className="flex gap-2">
                    <button onClick={kopyala} className="text-xs font-bold text-slate-600 bg-slate-100 px-3 py-1.5 rounded-lg hover:bg-slate-200 transition-colors flex items-center gap-1">
                        <i className="fa-regular fa-copy"></i> Kopyala
                    </button>
                    <button onClick={temizle} className="text-xs font-bold text-rose-600 bg-rose-50 px-3 py-1.5 rounded-lg hover:bg-rose-100 transition-colors flex items-center gap-1">
                        <i className="fa-solid fa-trash-can"></i> Temizle
                    </button>
                </div>
            </div>

            {/* Metin Alanı */}
            <div className="relative">
                <textarea
                    value={metin}
                    onChange={(e) => setMetin(e.target.value)}
                    placeholder="Metnini buraya yaz veya yapıştır..."
                    className="w-full h-[500px] p-6 bg-white border border-slate-200 rounded-b-2xl rounded-tl-none text-slate-700 text-lg leading-relaxed focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 resize-y shadow-sm font-sans"
                    spellCheck="false"
                ></textarea>
                
                {/* Sağ Alt Köşe Sayacı */}
                <div className="absolute bottom-4 right-4 bg-slate-100/80 backdrop-blur text-slate-500 text-xs font-bold px-3 py-1 rounded-full border border-slate-200">
                    {istatistik.karakter} Karakter
                </div>
            </div>

          </div>

          {/* --- SAĞ TARA: İSTATİSTİK PANELİ (Cols-4) --- */}
          <div className="lg:col-span-4 space-y-6 sticky top-32">
            
            {/* Ana İstatistikler (Grid) */}
            <div className="bg-white p-6 rounded-3xl shadow-xl shadow-slate-200/60 border border-slate-100">
                <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                    <i className="fa-solid fa-chart-simple text-indigo-500"></i> Metin Analizi
                </h3>
                
                <div className="grid grid-cols-2 gap-4">
                    {/* Kelime */}
                    <div className="bg-indigo-50 p-4 rounded-2xl border border-indigo-100 text-center">
                        <div className="text-3xl font-black text-indigo-600">{istatistik.kelime}</div>
                        <div className="text-xs font-bold text-indigo-400 uppercase">Kelime</div>
                    </div>
                    {/* Karakter */}
                    <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 text-center">
                        <div className="text-3xl font-black text-slate-700">{istatistik.karakter}</div>
                        <div className="text-xs font-bold text-slate-400 uppercase">Karakter</div>
                    </div>
                </div>

                <div className="mt-4 space-y-3">
                    <div className="flex justify-between items-center text-sm border-b border-slate-50 pb-2">
                        <span className="text-slate-500">Boşluksuz Karakter</span>
                        <span className="font-bold text-slate-700">{istatistik.bosluksuz}</span>
                    </div>
                    <div className="flex justify-between items-center text-sm border-b border-slate-50 pb-2">
                        <span className="text-slate-500">Paragraf Sayısı</span>
                        <span className="font-bold text-slate-700">{istatistik.paragraf}</span>
                    </div>
                    <div className="flex justify-between items-center text-sm border-b border-slate-50 pb-2">
                        <span className="text-slate-500">Cümle Sayısı</span>
                        <span className="font-bold text-slate-700">{istatistik.cumle}</span>
                    </div>
                    <div className="flex justify-between items-center text-sm pt-1">
                        <span className="text-slate-500 flex items-center gap-2">
                            <i className="fa-regular fa-clock"></i> Okuma Süresi
                        </span>
                        <span className="font-bold text-slate-700">{istatistik.okumaSuresi} dk</span>
                    </div>
                </div>
            </div>

            {/* Keyword Density (Anahtar Kelime Yoğunluğu) */}
            {yogunluk.length > 0 && (
                <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
                    <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2 text-sm">
                        <i className="fa-solid fa-tags text-emerald-500"></i> En Çok Kullanılanlar
                    </h3>
                    <div className="space-y-2">
                        {yogunluk.map(([kelime, sayi], index) => (
                            <div key={index} className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <span className="w-5 h-5 flex items-center justify-center bg-slate-100 text-[10px] font-bold rounded-full text-slate-500">{index + 1}</span>
                                    <span className="text-sm font-medium text-slate-700 capitalize">{kelime}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <div className="w-16 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                                        <div 
                                            className="h-full bg-emerald-400 rounded-full" 
                                            style={{ width: `${(sayi / istatistik.kelime) * 100 * 5}%` }} // Görsel ölçekleme
                                        ></div>
                                    </div>
                                    <span className="text-xs font-bold text-slate-500">{sayi}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Platform Limitleri (Info) */}
            <div className="bg-blue-50 p-5 rounded-2xl border border-blue-100 text-xs text-blue-800 space-y-2">
                <div className="font-bold text-blue-900 mb-2">Sosyal Medya Limitleri (Max)</div>
                <div className="flex justify-between"><span>Twitter (X):</span> <strong>280</strong></div>
                <div className="flex justify-between"><span>Instagram Bio:</span> <strong>150</strong></div>
                <div className="flex justify-between"><span>Google Meta:</span> <strong>160</strong></div>
                <div className="flex justify-between"><span>LinkedIn Post:</span> <strong>3000</strong></div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}