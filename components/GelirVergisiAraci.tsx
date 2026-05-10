"use client";

import { useState, useEffect } from "react";
import { getDynamicSeo } from "@/lib/seo";

export async function generateMetadata() {
  return await getDynamicSeo("/gelir-vergisi", {
    title: "Gelir Vergisi Hesaplama 2026 - Vergi Dilimleri",
    description: "Yıllık kazancınıza göre ödemeniz gereken gelir vergisini hesaplayın. 2026 güncel vergi dilimleri ve kesintiler.",
    keywords: ["gelir vergisi", "vergi hesaplama", "vergi dilimi", "stopaj hesaplama"]
  });
}

export default function GelirVergisi() {
  // --- AYARLAR (2026 Tahmini Verileri) ---
  const ASGARI_UCRET_BRUT = 28000; 
  // Tahmini 2026 Vergi Dilimleri (Kümülatif Matrah Sınırları)
  const DILIMLER = [
    { limit: 158000, oran: 0.15 }, // 158 bin TL'ye kadar %15
    { limit: 380000, oran: 0.20 }, // 380 bin TL'ye kadar %20
    { limit: 800000, oran: 0.27 }, // 800 bin TL'ye kadar %27
    { limit: 4300000, oran: 0.35 }, // 4.3 Milyon TL'ye kadar %35
    { limit: Infinity, oran: 0.40 } // Üstü %40
  ];

  // --- STATE'LER ---
  const [brutMaas, setBrutMaas] = useState<number | "">("");
  const [sonucTablosu, setSonucTablosu] = useState<any[]>([]);
  const [toplamYillikVergi, setToplamYillikVergi] = useState(0);
  const [ortalamaNet, setOrtalamaNet] = useState(0);

  // --- MATEMATİKSEL FONKSİYONLAR ---

  // Kümülatif matraha göre o ayki vergiyi hesaplar
  const kümülatifVergiHesapla = (kümülatifMatrah: number) => {
    let hesaplananVergi = 0;
    let kalanMatrah = kümülatifMatrah;
    let oncekiDilimLimiti = 0;

    for (let i = 0; i < DILIMLER.length; i++) {
      const dilim = DILIMLER[i];
      const dilimFarki = dilim.limit - oncekiDilimLimiti;

      if (kalanMatrah > dilimFarki) {
        hesaplananVergi += dilimFarki * dilim.oran;
        kalanMatrah -= dilimFarki;
        oncekiDilimLimiti = dilim.limit;
      } else {
        hesaplananVergi += kalanMatrah * dilim.oran;
        break;
      }
    }
    return hesaplananVergi;
  };

  // --- ANA HESAPLAMA MOTORU ---
  useEffect(() => {
    if (typeof brutMaas === "number" && brutMaas > 0) {
      
      const aylar = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];
      let geciciTablo = [];
      
      let kümülatifMatrahPersonel = 0;
      let kümülatifMatrahAsgari = 0;
      let toplamYillikGV = 0;
      let toplamYillikNet = 0;

      // Sabit Kesintiler
      const sgkIsci = brutMaas * 0.14;
      const issizlikIsci = brutMaas * 0.01;
      const aylikMatrah = brutMaas - (sgkIsci + issizlikIsci);
      const damgaVergisi = (brutMaas * 0.00759) - (ASGARI_UCRET_BRUT * 0.00759); // DV İstisnası düşülmüş

      // Asgari Ücret Verileri (Sabit)
      const asgariSgk = ASGARI_UCRET_BRUT * 0.14;
      const asgariIssizlik = ASGARI_UCRET_BRUT * 0.01;
      const asgariMatrah = ASGARI_UCRET_BRUT - (asgariSgk + asgariIssizlik);

      // Ay Ay Döngü
      for (let i = 0; i < 12; i++) {
        // 1. Personel Vergi Hesabı
        const oncekiToplamVergiPersonel = kümülatifVergiHesapla(kümülatifMatrahPersonel);
        kümülatifMatrahPersonel += aylikMatrah;
        const yeniToplamVergiPersonel = kümülatifVergiHesapla(kümülatifMatrahPersonel);
        const buAykiTamVergi = yeniToplamVergiPersonel - oncekiToplamVergiPersonel;

        // 2. Asgari Ücret Vergi Hesabı (İstisna İçin)
        const oncekiToplamVergiAsgari = kümülatifVergiHesapla(kümülatifMatrahAsgari);
        kümülatifMatrahAsgari += asgariMatrah;
        const yeniToplamVergiAsgari = kümülatifVergiHesapla(kümülatifMatrahAsgari);
        const buAykiIstisna = yeniToplamVergiAsgari - oncekiToplamVergiAsgari;

        // 3. Ödenecek Nihai Vergi
        let odenecekGV = buAykiTamVergi - buAykiIstisna;
        if (odenecekGV < 0) odenecekGV = 0;

        // 4. Net Maaş
        const kesintilerToplami = sgkIsci + issizlikIsci + odenecekGV + (damgaVergisi > 0 ? damgaVergisi : 0);
        const netMaas = brutMaas - kesintilerToplami;

        // Vergi Dilimini Tahmin Etme (Basit Gösterim)
        const oranYuzde = (buAykiTamVergi / aylikMatrah) * 100;

        geciciTablo.push({
            ay: aylar[i],
            brut: brutMaas,
            kumulatif: kümülatifMatrahPersonel,
            odenecekGV: odenecekGV,
            istisna: buAykiIstisna,
            net: netMaas,
            dilim: Math.round(oranYuzde)
        });

        toplamYillikGV += odenecekGV;
        toplamYillikNet += netMaas;
      }

      setSonucTablosu(geciciTablo);
      setToplamYillikVergi(toplamYillikGV);
      setOrtalamaNet(toplamYillikNet / 12);

    } else {
      setSonucTablosu([]);
      setToplamYillikVergi(0);
      setOrtalamaNet(0);
    }
  }, [brutMaas]);

  // Para Formatı
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("tr-TR", {
      style: "currency",
      currency: "TRY",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  return (
    <div className="min-h-screen bg-slate-50 pt-32 pb-12 px-4">
      <div className="max-w-6xl mx-auto">
        
        {/* Başlık */}
        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-2">
            Gelir Vergisi Hesaplama
          </h1>
          <p className="text-slate-500 max-w-2xl mx-auto">
            Maaşınızın yıl içindeki vergi dilimi değişimlerini ve aylar bazında net maaşınızı simüle edin.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* --- SOL TARA: GİRİŞ FORMU (Cols-4) --- */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-slate-100">
                <div className="mb-6">
                <label className="block text-sm font-bold text-slate-700 mb-2">Aylık Brüt Maaş</label>
                <div className="relative group">
                    <input
                    type="number"
                    placeholder="40000"
                    value={brutMaas}
                    onChange={(e) => setBrutMaas(e.target.value === "" ? "" : parseFloat(e.target.value))}
                    className="w-full pl-4 pr-12 py-4 bg-slate-50 border border-slate-200 rounded-xl text-xl font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                    />
                    <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">₺</span>
                </div>
                </div>
                
                <div className="bg-blue-50 p-4 rounded-xl text-sm text-blue-800 border border-blue-100">
                    <i className="fa-solid fa-circle-info mr-2"></i>
                    Hesaplama 2026 tahmini vergi dilimleri ve asgari ücret istisnası dahil edilerek yapılmaktadır.
                </div>
            </div>

            {/* Yıllık Özet Kartı */}
            {sonucTablosu.length > 0 && (
                <div className="bg-slate-900 text-white p-6 rounded-3xl shadow-xl relative overflow-hidden">
                    <div className="relative z-10">
                        <h3 className="text-slate-400 text-sm font-bold uppercase mb-4">Yıllık Projeksiyon</h3>
                        
                        <div className="mb-6">
                            <div className="text-xs text-slate-400 mb-1">Toplam Ödenecek Gelir Vergisi</div>
                            <div className="text-3xl font-extrabold text-rose-400">{formatCurrency(toplamYillikVergi)}</div>
                        </div>

                        <div>
                            <div className="text-xs text-slate-400 mb-1">Aylık Ortalama Net Maaş</div>
                            <div className="text-3xl font-extrabold text-emerald-400">{formatCurrency(ortalamaNet)}</div>
                        </div>
                    </div>
                    {/* Arkaplan */}
                    <div className="absolute top-0 right-0 w-40 h-40 bg-blue-600 rounded-full blur-[80px] opacity-20 -mr-10 -mt-10"></div>
                </div>
            )}
          </div>

          {/* --- SAĞ TARA: DETAYLI TABLO (Cols-8) --- */}
          <div className="lg:col-span-8">
            {sonucTablosu.length > 0 ? (
                <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden animate-in fade-in slide-in-from-bottom-4">
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left">
                            <thead className="text-xs text-slate-500 uppercase bg-slate-50 border-b border-slate-100">
                                <tr>
                                    <th className="px-6 py-4 font-bold">Ay</th>
                                    <th className="px-6 py-4 font-bold">Kümülatif Matrah</th>
                                    <th className="px-6 py-4 font-bold text-center">Vergi Dilimi</th>
                                    <th className="px-6 py-4 font-bold text-right text-rose-600">Kesilen Vergi</th>
                                    <th className="px-6 py-4 font-bold text-right text-emerald-600">Net Maaş</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {sonucTablosu.map((row, index) => (
                                    <tr key={index} className="hover:bg-slate-50 transition-colors">
                                        <td className="px-6 py-4 font-bold text-slate-800">{row.ay}</td>
                                        <td className="px-6 py-4 text-slate-600">{formatCurrency(row.kumulatif)}</td>
                                        <td className="px-6 py-4 text-center">
                                            <span className={`inline-block px-2 py-1 rounded text-xs font-bold 
                                                ${row.dilim <= 15 ? 'bg-green-100 text-green-700' : 
                                                  row.dilim <= 20 ? 'bg-blue-100 text-blue-700' : 
                                                  row.dilim <= 27 ? 'bg-orange-100 text-orange-700' : 
                                                  'bg-red-100 text-red-700'}`}>
                                                %{row.dilim}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-right font-medium text-rose-600">
                                            {formatCurrency(row.odenecekGV)}
                                        </td>
                                        <td className="px-6 py-4 text-right font-bold text-slate-900">
                                            {formatCurrency(row.net)}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            ) : (
                <div className="h-full min-h-[400px] bg-white rounded-3xl border border-slate-100 flex flex-col items-center justify-center text-slate-400 p-8 text-center">
                    <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mb-4">
                        <i className="fa-solid fa-table-list text-3xl"></i>
                    </div>
                    <h3 className="text-lg font-bold text-slate-600">Detaylı Tablo</h3>
                    <p className="max-w-xs mx-auto mt-2">
                        Yıl boyunca maaşınızın ne kadarının vergiye gittiğini ve net maaş değişimini görmek için sol taraftan brüt maaşınızı girin.
                    </p>
                </div>
            )}
          </div>

        </div>

        {/* --- SEO METNİ --- */}
        <div className="mt-16 border-t border-slate-200 pt-10">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Vergi Dilimi ve Kümülatif Matrah Nedir?</h2>
            <div className="prose prose-slate text-slate-500 max-w-none">
                <p>
                    <strong>Artan Oranlı Vergi Sistemi:</strong> Türkiye'de gelir vergisi, kazancınız arttıkça artan oranlarda alınır. Yılbaşında %15 ile başlar, geliriniz biriktikçe (kümülatif matrah) %20, %27, %35 ve %40'lık dilimlere girersiniz.
                </p>
                <p>
                    <strong>Kümülatif Matrah:</strong> Brüt maaşınızdan SGK ve İşsizlik primleri düşüldükten sonra kalan tutarın, Ocak ayından itibaren toplanarak ilerlemesidir. Vergi dilimi bu toplama göre belirlenir.
                </p>
                <p>
                    Bu araç, Asgari Ücret İstisnası (AGİ yerine gelen sistem) dahil edilerek, gerçekte cebinizden çıkacak vergiyi ve elinize geçecek net rakamı hesaplar.
                </p>
            </div>
        </div>

      </div>
    </div>
  );
}