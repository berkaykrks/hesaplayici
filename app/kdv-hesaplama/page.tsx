"use client";

import { useState, useEffect } from "react";

export default function KDVHesaplama() {
  // State'ler (Durum Yönetimi)
  const [tutar, setTutar] = useState<number | "">(""); // Kullanıcının girdiği para
  const [oran, setOran] = useState<number>(20); // Varsayılan KDV oranı (%20)
  const [hesapTipi, setHesapTipi] = useState<"dahil" | "haric">("dahil"); // Hesaplama yönü

  // Sonuç State'leri
  const [sonuc, setSonuc] = useState({
    anaPara: 0,
    kdvTutari: 0,
    toplamTutar: 0,
  });

  // Her değişiklikte otomatik hesapla
  useEffect(() => {
    if (typeof tutar === "number" && tutar > 0) {
      let anaPara = 0;
      let kdvTutari = 0;
      let toplamTutar = 0;

      if (hesapTipi === "dahil") {
        // KDV Dahil Hesaplama (Girilen tutarın içinden KDV'yi bul)
        // Formül: Tutar / (1 + oran/100)
        anaPara = tutar / (1 + oran / 100);
        toplamTutar = tutar;
        kdvTutari = toplamTutar - anaPara;
      } else {
        // KDV Hariç Hesaplama (Girilen tutarın üzerine KDV ekle)
        // Formül: Tutar * (1 + oran/100)
        anaPara = tutar;
        kdvTutari = tutar * (oran / 100);
        toplamTutar = tutar + kdvTutari;
      }

      setSonuc({
        anaPara: anaPara,
        kdvTutari: kdvTutari,
        toplamTutar: toplamTutar,
      });
    } else {
      // Tutar silinirse sıfırla
      setSonuc({ anaPara: 0, kdvTutari: 0, toplamTutar: 0 });
    }
  }, [tutar, oran, hesapTipi]);

  // Para formatı (TL simgesi ve virgül ayarı)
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
      <div className="max-w-4xl mx-auto">
        
        {/* Başlık */}
        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-2">
            KDV Hesaplama
          </h1>
          <p className="text-slate-500">
            Güncel oranlarla KDV dahil ve hariç tutarları kolayca hesaplayın.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          
          {/* --- SOL TARA: HESAPLAMA FORMU --- */}
          <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-slate-100">
            
            {/* Tutar Girişi */}
            <div className="mb-6">
              <label className="block text-sm font-bold text-slate-700 mb-2">
                Tutar Giriniz
              </label>
              <div className="relative">
                <input
                  type="number"
                  placeholder="0.00"
                  value={tutar}
                  onChange={(e) => setTutar(e.target.value === "" ? "" : parseFloat(e.target.value))}
                  className="w-full pl-4 pr-12 py-4 bg-slate-50 border border-slate-200 rounded-xl text-xl font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">
                  ₺
                </span>
              </div>
            </div>

            {/* KDV Oranı Seçimi */}
            <div className="mb-6">
              <label className="block text-sm font-bold text-slate-700 mb-2">
                KDV Oranı
              </label>
              <div className="grid grid-cols-3 gap-3">
                {[1, 10, 20].map((rate) => (
                  <button
                    key={rate}
                    onClick={() => setOran(rate)}
                    className={`py-3 rounded-xl font-bold transition-all duration-200 border ${
                      oran === rate
                        ? "bg-blue-600 text-white border-blue-600 shadow-lg shadow-blue-200"
                        : "bg-white text-slate-600 border-slate-200 hover:border-blue-300 hover:bg-blue-50"
                    }`}
                  >
                    %{rate}
                  </button>
                ))}
              </div>
            </div>

            {/* Hesaplama Tipi (Dahil / Hariç) */}
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">
                Hesaplama Yöntemi
              </label>
              <div className="grid grid-cols-2 bg-slate-100 p-1.5 rounded-xl">
                <button
                  onClick={() => setHesapTipi("dahil")}
                  className={`py-2.5 rounded-lg text-sm font-bold transition-all ${
                    hesapTipi === "dahil"
                      ? "bg-white text-slate-900 shadow-sm"
                      : "text-slate-500 hover:text-slate-700"
                  }`}
                >
                  İçinden Düş (KDV Dahil)
                </button>
                <button
                  onClick={() => setHesapTipi("haric")}
                  className={`py-2.5 rounded-lg text-sm font-bold transition-all ${
                    hesapTipi === "haric"
                      ? "bg-white text-slate-900 shadow-sm"
                      : "text-slate-500 hover:text-slate-700"
                  }`}
                >
                  Üstüne Ekle (KDV Hariç)
                </button>
              </div>
            </div>

          </div>

          {/* --- SAĞ TARAF: SONUÇ KARTI --- */}
          <div className="bg-slate-900 text-white p-6 md:p-8 rounded-3xl shadow-xl shadow-slate-200 relative overflow-hidden">
            {/* Dekoratif Arka Plan */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600 rounded-full blur-[80px] opacity-20 -mr-20 -mt-20"></div>

            <h3 className="text-lg font-medium text-slate-300 mb-6 border-b border-slate-700 pb-4">
              Hesaplama Sonucu
            </h3>

            <div className="space-y-6 relative z-10">
              
              {/* KDV'siz Tutar */}
              <div className="flex justify-between items-center">
                <span className="text-slate-400">KDV'siz Tutar</span>
                <span className="text-xl font-bold">
                  {formatCurrency(sonuc.anaPara)}
                </span>
              </div>

              {/* KDV Tutarı */}
              <div className="flex justify-between items-center">
                <span className="text-slate-400">KDV Tutarı (%{oran})</span>
                <span className="text-xl font-bold text-blue-400">
                  + {formatCurrency(sonuc.kdvTutari)}
                </span>
              </div>

              {/* Çizgi */}
              <div className="h-px bg-slate-700"></div>

              {/* Genel Toplam */}
              <div className="flex justify-between items-center pt-2">
                <span className="text-slate-200 font-medium">Genel Toplam</span>
                <span className="text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">
                  {formatCurrency(sonuc.toplamTutar)}
                </span>
              </div>

            </div>
          </div>

        </div>

        {/* --- ALT BİLGİ (SEO İÇİN) --- */}
        <div className="mt-16 bg-white p-8 rounded-3xl border border-slate-100">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">KDV Nedir ve Nasıl Hesaplanır?</h2>
            <div className="prose prose-slate text-slate-500">
                <p>
                    Katma Değer Vergisi (KDV), yapılan mal ve hizmet teslimlerinde, malın veya hizmetin bedeli üzerinden hesaplanan bir tüketim vergisidir.
                </p>
                <ul className="list-disc pl-5 space-y-2 mt-4">
                    <li><strong>KDV Hariç Hesaplama:</strong> Net tutarın üzerine belirlenen oran (%1, %10, %20) kadar ekleme yapılır.</li>
                    <li><strong>KDV Dahil Hesaplama:</strong> Toplam tutarın içinden vergi miktarı ayrıştırılarak net tutar bulunur.</li>
                </ul>
                <p className="mt-4">
                    Türkiye'de güncel KDV oranları temel gıda maddeleri için %1, tekstil gibi bazı ürünler için %10 ve genel hizmet/ürünler için %20 olarak uygulanmaktadır.
                </p>
            </div>
        </div>

      </div>
    </div>
  );
}