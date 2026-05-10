"use client";

import { useState, useEffect } from "react";
import { getDynamicSeo } from "@/lib/seo";

export async function generateMetadata() {
  return await getDynamicSeo("/kidem-itibar-hesaplama", {
    title: "Kıdem ve İhbar Tazminatı Hesaplama 2026",
    description: "İşten ayrılma durumunda alacağınız kıdem ve ihbar tazminatını güncel tavan ücretlere göre hesaplayın.",
    keywords: ["kıdem tazminatı", "ihbar tazminatı", "tazminat hesaplama", "işten çıkış"]
  });
}

export default function KidemIhbarHesaplama() {
  // --- SABİTLER (2026 Tahmini Verileri) ---
  const KIDEM_TAVANI = 65000; // 2026 Tahmini Tavan Ücret
  const DAMGA_VERGISI = 0.00759;
  const GELIR_VERGISI = 0.15; // İhbar için varsayılan ilk dilim

  // --- STATE'LER ---
  const [girisTarihi, setGirisTarihi] = useState("");
  const [cikisTarihi, setCikisTarihi] = useState("");
  const [brutMaas, setBrutMaas] = useState<number | "">("");
  const [ekUcretler, setEkUcretler] = useState<number | "">(""); // Yol, Yemek, İkramiye vb. (Aylık ortalama)
  const [ihbarDahil, setIhbarDahil] = useState(true); // İhbar tazminatı hesaplansın mı?

  // Sonuç State'i
  const [sonuc, setSonuc] = useState({
    calismaSuresi: { yil: 0, ay: 0, gun: 0 },
    kidemTazminati: { brut: 0, damgaVergisi: 0, net: 0 },
    ihbarTazminati: { sureHafta: 0, brut: 0, gelirVergisi: 0, damgaVergisi: 0, net: 0 },
    toplamOdeme: 0,
    hesaplandi: false
  });

  // --- HESAPLAMA MOTORU ---
  const hesapla = () => {
    if (!girisTarihi || !cikisTarihi || typeof brutMaas !== "number" || brutMaas <= 0) return;

    const baslangic = new Date(girisTarihi);
    const bitis = new Date(cikisTarihi);

    if (bitis <= baslangic) {
      alert("Çıkış tarihi, giriş tarihinden önce olamaz!");
      return;
    }

    // 1. Çalışma Süresini Hesapla (Yıl - Ay - Gün)
    let yil = bitis.getFullYear() - baslangic.getFullYear();
    let ay = bitis.getMonth() - baslangic.getMonth();
    let gun = bitis.getDate() - baslangic.getDate();

    if (gun < 0) {
      ay -= 1;
      // Bir önceki ayın gün sayısını ekle
      const prevMonth = new Date(bitis.getFullYear(), bitis.getMonth(), 0);
      gun += prevMonth.getDate();
    }
    if (ay < 0) {
      yil -= 1;
      ay += 12;
    }

    // Toplam gün sayısı (İhbar süresi hesabı için yaklaşık)
    const toplamGunFarki = Math.floor((bitis.getTime() - baslangic.getTime()) / (1000 * 60 * 60 * 24));

    // 2. Giydirilmiş Ücret Hesabı (Maaş + Yan Haklar)
    const yanHaklar = typeof ekUcretler === "number" ? ekUcretler : 0;
    let giydirilmisUcret = brutMaas + yanHaklar;

    // 3. Kıdem Tazminatı Hesabı
    // Kıdem Tavanı Kontrolü: Giydirilmiş ücret tavanı aşamaz
    const kidemEsasUcret = giydirilmisUcret > KIDEM_TAVANI ? KIDEM_TAVANI : giydirilmisUcret;

    // Formül: (Yıl + Ay/12 + Gün/365) * Esas Ücret
    const kidemBrut = (yil + (ay / 12) + (gun / 365)) * kidemEsasUcret;
    const kidemDV = kidemBrut * DAMGA_VERGISI;
    const kidemNet = kidemBrut - kidemDV;

    // 4. İhbar Tazminatı Hesabı
    let ihbarSureHafta = 0;
    let ihbarNet = 0;
    let ihbarBrut = 0;
    let ihbarGV = 0;
    let ihbarDV = 0;

    if (ihbarDahil) {
      // İhbar Süreleri (İş Kanunu Madde 17)
      if (toplamGunFarki < 180) ihbarSureHafta = 2; // 6 aydan az
      else if (toplamGunFarki < 540) ihbarSureHafta = 4; // 6 ay - 1.5 yıl
      else if (toplamGunFarki < 1080) ihbarSureHafta = 6; // 1.5 yıl - 3 yıl
      else ihbarSureHafta = 8; // 3 yıldan fazla

      // İhbar Formülü: (Giydirilmiş Brüt / 30) * (Hafta * 7)
      const gunlukBrut = giydirilmisUcret / 30;
      ihbarBrut = gunlukBrut * (ihbarSureHafta * 7);
      
      ihbarGV = ihbarBrut * GELIR_VERGISI;
      ihbarDV = ihbarBrut * DAMGA_VERGISI;
      ihbarNet = ihbarBrut - (ihbarGV + ihbarDV);
    }

    setSonuc({
      calismaSuresi: { yil, ay, gun },
      kidemTazminati: { brut: kidemBrut, damgaVergisi: kidemDV, net: kidemNet },
      ihbarTazminati: { sureHafta: ihbarSureHafta, brut: ihbarBrut, gelirVergisi: ihbarGV, damgaVergisi: ihbarDV, net: ihbarNet },
      toplamOdeme: kidemNet + ihbarNet,
      hesaplandi: true
    });
  };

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
      <div className="max-w-6xl mx-auto">
        
        {/* Başlık */}
        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-2">
            Kıdem ve İhbar Tazminatı Hesaplama
          </h1>
          <p className="text-slate-500 max-w-2xl mx-auto">
            İşten ayrılma durumunda alabileceğiniz tazminat tutarlarını, güncel tavan ücretleri ve vergi kesintileriyle hesaplayın.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* --- SOL TARA: GİRİŞ FORMU (Cols-5) --- */}
          <div className="lg:col-span-5 bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-slate-100">
            
            {/* Tarih Girişleri */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">İşe Giriş Tarihi</label>
                <input
                  type="date"
                  value={girisTarihi}
                  onChange={(e) => setGirisTarihi(e.target.value)}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">İşten Çıkış Tarihi</label>
                <input
                  type="date"
                  value={cikisTarihi}
                  onChange={(e) => setCikisTarihi(e.target.value)}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>
            </div>

            {/* Brüt Maaş */}
            <div className="mb-6">
              <label className="block text-sm font-bold text-slate-700 mb-2">Brüt Maaşınız</label>
              <div className="relative">
                <input
                  type="number"
                  placeholder="0.00"
                  value={brutMaas}
                  onChange={(e) => setBrutMaas(e.target.value === "" ? "" : parseFloat(e.target.value))}
                  className="w-full pl-4 pr-12 py-4 bg-slate-50 border border-slate-200 rounded-xl text-xl font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">₺</span>
              </div>
              <p className="text-xs text-slate-400 mt-2">* AGİ hariç aylık brüt ücret.</p>
            </div>

            {/* Ek Ücretler (Opsiyonel) */}
            <div className="mb-6">
              <label className="block text-sm font-bold text-slate-700 mb-2">
                Ek Ödemeler (Yol, Yemek, İkramiye)
                <span className="ml-2 text-xs font-normal text-slate-400">(Aylık Ortalama)</span>
              </label>
              <div className="relative">
                <input
                  type="number"
                  placeholder="0.00"
                  value={ekUcretler}
                  onChange={(e) => setEkUcretler(e.target.value === "" ? "" : parseFloat(e.target.value))}
                  className="w-full pl-4 pr-12 py-3 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">₺</span>
              </div>
            </div>

            {/* Switch: İhbar Tazminatı */}
            <div className="flex items-center justify-between bg-slate-50 p-4 rounded-xl mb-8 border border-slate-100">
                <span className="text-sm font-bold text-slate-700">İhbar Tazminatı Hesapla</span>
                <button 
                    onClick={() => setIhbarDahil(!ihbarDahil)}
                    className={`w-12 h-7 rounded-full p-1 transition-colors duration-300 ${ihbarDahil ? 'bg-blue-600' : 'bg-slate-300'}`}
                >
                    <div className={`w-5 h-5 bg-white rounded-full shadow-sm transition-transform duration-300 ${ihbarDahil ? 'translate-x-5' : 'translate-x-0'}`}></div>
                </button>
            </div>

            {/* Hesapla Butonu */}
            <button
                onClick={hesapla}
                className="w-full py-4 bg-blue-600 text-white text-lg font-bold rounded-xl shadow-lg shadow-blue-600/30 hover:bg-blue-700 hover:scale-[1.02] transition-all active:scale-95"
            >
                HESAPLA
            </button>

          </div>

          {/* --- SAĞ TARAF: SONUÇ KARTI (Cols-7) --- */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Büyük Sonuç Özeti */}
            <div className={`bg-slate-900 text-white p-8 rounded-3xl shadow-xl shadow-slate-200 relative overflow-hidden transition-all duration-500 ${sonuc.hesaplandi ? 'opacity-100 translate-y-0' : 'opacity-50 translate-y-4 grayscale'}`}>
                {/* Arkaplan Efekti */}
                <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full blur-[120px] opacity-30 -mr-20 -mt-20"></div>

                <div className="relative z-10 flex flex-col md:flex-row justify-between md:items-end gap-6">
                    <div>
                        <h3 className="text-slate-400 font-medium mb-1">Toplam Ödenecek Net Tutar</h3>
                        <div className="text-4xl md:text-5xl font-extrabold tracking-tight text-white">
                             {formatCurrency(sonuc.toplamOdeme)}
                        </div>
                    </div>
                    {sonuc.hesaplandi && (
                        <div className="text-right">
                            <div className="text-sm text-slate-400">Hizmet Süresi</div>
                            <div className="text-xl font-bold">
                                {sonuc.calismaSuresi.yil} Yıl, {sonuc.calismaSuresi.ay} Ay, {sonuc.calismaSuresi.gun} Gün
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Detay Kartları (Grid) */}
            {sonuc.hesaplandi && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
                    
                    {/* Kıdem Tazminatı Detayı */}
                    <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-24 h-24 bg-blue-50 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-110"></div>
                        <div className="relative z-10">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center">
                                    <i className="fa-solid fa-award text-lg"></i>
                                </div>
                                <h3 className="text-lg font-bold text-slate-900">Kıdem Tazminatı</h3>
                            </div>
                            
                            <div className="space-y-3">
                                <div className="flex justify-between text-sm">
                                    <span className="text-slate-500">Brüt Tutar</span>
                                    <span className="font-bold text-slate-700">{formatCurrency(sonuc.kidemTazminati.brut)}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-slate-500">Damga Vergisi</span>
                                    <span className="font-bold text-red-500">-{formatCurrency(sonuc.kidemTazminati.damgaVergisi)}</span>
                                </div>
                                <div className="h-px bg-slate-100 my-2"></div>
                                <div className="flex justify-between items-center">
                                    <span className="font-bold text-slate-900">Net Kıdem</span>
                                    <span className="text-xl font-extrabold text-blue-600">{formatCurrency(sonuc.kidemTazminati.net)}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* İhbar Tazminatı Detayı (Eğer açıksa) */}
                    {ihbarDahil && (
                        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm relative overflow-hidden group">
                            <div className="absolute top-0 right-0 w-24 h-24 bg-orange-50 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-110"></div>
                            <div className="relative z-10">
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="w-10 h-10 bg-orange-100 text-orange-600 rounded-lg flex items-center justify-center">
                                        <i className="fa-solid fa-bullhorn text-lg"></i>
                                    </div>
                                    <h3 className="text-lg font-bold text-slate-900">İhbar Tazminatı</h3>
                                </div>
                                
                                <div className="space-y-3">
                                     <div className="flex justify-between text-sm">
                                        <span className="text-slate-500">İhbar Süresi</span>
                                        <span className="font-bold text-slate-700">{sonuc.ihbarTazminati.sureHafta} Hafta</span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                        <span className="text-slate-500">Brüt Tutar</span>
                                        <span className="font-bold text-slate-700">{formatCurrency(sonuc.ihbarTazminati.brut)}</span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                        <span className="text-slate-500">Kesintiler (GV+DV)</span>
                                        <span className="font-bold text-red-500">
                                            -{formatCurrency(sonuc.ihbarTazminati.gelirVergisi + sonuc.ihbarTazminati.damgaVergisi)}
                                        </span>
                                    </div>
                                    <div className="h-px bg-slate-100 my-2"></div>
                                    <div className="flex justify-between items-center">
                                        <span className="font-bold text-slate-900">Net İhbar</span>
                                        <span className="text-xl font-extrabold text-orange-600">{formatCurrency(sonuc.ihbarTazminati.net)}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                </div>
            )}
            
            {/* Bilgi Notu */}
            {!sonuc.hesaplandi && (
                <div className="flex flex-col items-center justify-center h-64 bg-slate-100 rounded-3xl border-2 border-dashed border-slate-300 text-slate-400">
                    <i className="fa-solid fa-calculator text-4xl mb-4"></i>
                    <p className="text-lg font-medium">Sonuçları görmek için formu doldurup "HESAPLA" butonuna basın.</p>
                </div>
            )}

          </div>

        </div>

        {/* --- SEO / BİLGİ METNİ --- */}
        <div className="mt-16 border-t border-slate-200 pt-10">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Kıdem ve İhbar Tazminatı Hakkında</h2>
            <div className="prose prose-slate text-slate-500 max-w-none">
                <p>
                    <strong>Kıdem Tazminatı:</strong> Aynı işyerinde en az 1 yıl çalışmış olan işçinin, iş sözleşmesinin belirli nedenlerle sona ermesi durumunda hak kazandığı toplu paradır. Her tam yıl için 30 günlük brüt ücret tutarında ödeme yapılır.
                </p>
                <p>
                    <strong>İhbar Tazminatı:</strong> İşveren veya işçi, iş sözleşmesini feshetmeden önce kanunda belirtilen sürelerde karşı tarafa bildirimde bulunmak zorundadır. Bu süreye uyulmazsa ödenmesi gereken tazminattır.
                </p>
                <ul className="list-disc pl-5 mt-2 space-y-1">
                    <li>Kıdem tazminatından sadece Damga Vergisi kesilir.</li>
                    <li>İhbar tazminatından hem Gelir Vergisi hem de Damga Vergisi kesilir.</li>
                    <li>Hesaplamalarda "Giydirilmiş Ücret" (Yol, yemek, ikramiye dahil) esas alınır.</li>
                </ul>
            </div>
        </div>

      </div>
    </div>
  );
}