"use client";

import { useState, useEffect } from "react";
import { getDynamicSeo } from "@/lib/seo";

export async function generateMetadata() {
  return await getDynamicSeo("/indirim-hesaplama", {
    title: "İndirim Hesaplama - Yüzde İndirim Tutarı",
    description: "Bir ürünün indirimli fiyatını ve ne kadar kazancınız olduğunu hesaplayın. %10, %20, %50 indirim hesaplayıcı.",
    keywords: ["indirim hesaplama", "yüzde hesaplama", "iskonto hesaplama", "kampanya fiyatı"]
  });
}

export default function IndirimHesaplama() {
    // --- STATE'LER ---
    const [fiyat, setFiyat] = useState<number | "">("");
    const [oran1, setOran1] = useState<number | "">("");
    const [ciftIndirim, setCiftIndirim] = useState(false);
    const [oran2, setOran2] = useState<number | "">(""); // Sepette ek indirim

    // Sonuç State
    const [sonuc, setSonuc] = useState<any>(null);

    // --- HESAPLAMA MOTORU ---
    useEffect(() => {
        if (typeof fiyat === "number" && fiyat > 0 && typeof oran1 === "number") {

            // 1. Ana İndirim
            const birinciIndirimTutari = fiyat * (oran1 / 100);
            let araToplam = fiyat - birinciIndirimTutari;

            let ikinciIndirimTutari = 0;

            // 2. Ek İndirim (Varsa)
            // Matematiksel Uyarı: %50 + %20, %70 yapmaz! 
            // 100 TL -> %50 indirim -> 50 TL kalır.
            // 50 TL -> %20 indirim -> 10 TL düşer -> 40 TL olur. (Toplam indirim %60 olur)

            if (ciftIndirim && typeof oran2 === "number") {
                ikinciIndirimTutari = araToplam * (oran2 / 100);
            }

            const sonFiyat = araToplam - ikinciIndirimTutari;
            const toplamIndirim = fiyat - sonFiyat;
            const toplamIndirimYuzdesi = (toplamIndirim / fiyat) * 100;

            setSonuc({
                orijinal: fiyat,
                sonFiyat: sonFiyat,
                kazanc: toplamIndirim,
                yuzde: toplamIndirimYuzdesi,
                araToplam: ciftIndirim ? araToplam : null
            });

        } else {
            setSonuc(null);
        }
    }, [fiyat, oran1, oran2, ciftIndirim]);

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
        <div className="min-h-screen bg-rose-50/50 pt-32 pb-12 px-4">
            <div className="max-w-5xl mx-auto">

                {/* Başlık */}
                <div className="text-center mb-10">
                    <div className="inline-block p-4 rounded-full bg-rose-500 text-white text-3xl mb-4 shadow-lg shadow-rose-500/30 animate-bounce">
                        🏷️
                    </div>
                    <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-2">
                        İndirim Hesaplama
                    </h1>
                    <p className="text-slate-500 max-w-2xl mx-auto">
                        Etiket fiyatını ve indirim oranını girin, cebinizden çıkacak net tutarı ve toplam kazancınızı anında görün.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

                    {/* --- SOL TARA: GİRİŞ FORMU (Cols-5) --- */}
                    <div className="lg:col-span-5 bg-white p-6 md:p-8 rounded-3xl shadow-xl shadow-rose-100 border border-rose-100 relative overflow-hidden">

                        {/* Ürün Fiyatı */}
                        <div className="mb-6">
                            <label className="block text-sm font-bold text-slate-700 mb-2">Etiket Fiyatı</label>
                            <div className="relative">
                                <input
                                    type="number"
                                    placeholder="1000"
                                    value={fiyat}
                                    onChange={(e) => setFiyat(e.target.value === "" ? "" : parseFloat(e.target.value))}
                                    className="w-full pl-4 pr-12 py-4 bg-rose-50 border border-rose-200 rounded-xl text-xl font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-rose-400 transition-all placeholder:text-rose-200"
                                />
                                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">₺</span>
                            </div>
                        </div>

                        {/* İndirim Oranı 1 */}
                        <div className="mb-6">
                            <label className="block text-sm font-bold text-slate-700 mb-2">İndirim Oranı</label>
                            <div className="grid grid-cols-4 gap-2">
                                {[10, 20, 30, 50].map(rate => (
                                    <button
                                        key={rate}
                                        onClick={() => setOran1(rate)}
                                        className={`py-2 rounded-lg font-bold text-sm border transition-all ${oran1 === rate ? 'bg-rose-500 text-white border-rose-500' : 'bg-white border-slate-200 text-slate-500 hover:bg-rose-50'}`}
                                    >
                                        %{rate}
                                    </button>
                                ))}
                            </div>
                            <div className="relative mt-2">
                                <input
                                    type="number"
                                    placeholder="Örn: 25"
                                    value={oran1}
                                    onChange={(e) => setOran1(e.target.value === "" ? "" : parseFloat(e.target.value))}
                                    className="w-full pl-4 pr-12 py-3 bg-white border border-slate-200 rounded-xl font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-rose-400"
                                />
                                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">%</span>
                            </div>
                        </div>

                        {/* Çifte İndirim Toggle */}
                        <div className="mb-6">
                            <div
                                onClick={() => setCiftIndirim(!ciftIndirim)}
                                className={`flex items-center justify-between p-4 rounded-xl border cursor-pointer transition-all ${ciftIndirim ? 'bg-indigo-50 border-indigo-200' : 'bg-slate-50 border-slate-200'}`}
                            >
                                <div className="flex items-center gap-3">
                                    <div className={`w-10 h-10 rounded-full flex items-center justify-center text-lg ${ciftIndirim ? 'bg-indigo-100 text-indigo-600' : 'bg-slate-200 text-slate-400'}`}>
                                        <i className="fa-solid fa-cart-plus"></i>
                                    </div>
                                    <div>
                                        <div className={`font-bold text-sm ${ciftIndirim ? 'text-indigo-900' : 'text-slate-500'}`}>Sepette Ek İndirim</div>
                                        <div className="text-xs text-slate-400">Örn: +%20 daha</div>
                                    </div>
                                </div>
                                <div className={`w-12 h-6 rounded-full p-1 transition-colors ${ciftIndirim ? 'bg-indigo-500' : 'bg-slate-300'}`}>
                                    <div className={`w-4 h-4 rounded-full bg-white shadow-sm transform transition-transform ${ciftIndirim ? 'translate-x-6' : 'translate-x-0'}`}></div>
                                </div>
                            </div>

                            {/* Ek İndirim Inputu */}
                            {ciftIndirim && (
                                <div className="mt-4 animate-in fade-in slide-in-from-top-2">
                                    <label className="block text-sm font-bold text-indigo-900 mb-2">Ek İndirim Oranı</label>
                                    <div className="relative">
                                        <input
                                            type="number"
                                            placeholder="Örn: 10"
                                            value={oran2}
                                            onChange={(e) => setOran2(e.target.value === "" ? "" : parseFloat(e.target.value))}
                                            className="w-full pl-4 pr-12 py-3 bg-white border border-indigo-200 rounded-xl font-bold text-indigo-900 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                                        />
                                        <span className="absolute right-4 top-1/2 -translate-y-1/2 text-indigo-400 font-bold">%</span>
                                    </div>
                                </div>
                            )}
                        </div>

                    </div>

                    {/* --- SAĞ TARA: SONUÇ FİŞİ (Cols-7) --- */}
                    <div className="lg:col-span-7 space-y-6">

                        {sonuc ? (
                            <div className="animate-in fade-in slide-in-from-right-4 duration-500">

                                {/* Etiket Görünümü */}
                                <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100 relative overflow-hidden">

                                    {/* Sol Üst Delik Süsü */}
                                    <div className="absolute top-6 left-6 w-4 h-4 bg-slate-100 rounded-full shadow-inner"></div>

                                    {/* İndirim Sticker */}
                                    <div className="absolute top-0 right-0">
                                        <div className="bg-red-600 text-white text-xs font-bold px-8 py-1 transform rotate-45 translate-x-8 translate-y-4 shadow-lg">
                                            %{Math.round(sonuc.yuzde)} İNDİRİM
                                        </div>
                                    </div>

                                    <div className="text-center mt-4">
                                        <div className="text-slate-400 font-bold text-lg line-through decoration-red-500 decoration-2 mb-1">
                                            {formatCurrency(sonuc.orijinal)}
                                        </div>

                                        {/* Ara Toplam Varsa Göster */}
                                        {sonuc.araToplam && (
                                            <div className="text-slate-400 font-medium text-sm mb-1">
                                                <span className="bg-slate-100 px-2 py-0.5 rounded">İlk İndirimli: {formatCurrency(sonuc.araToplam)}</span>
                                            </div>
                                        )}

                                        <div className="text-6xl md:text-7xl font-black text-rose-600 tracking-tighter my-4">
                                            {formatCurrency(sonuc.sonFiyat).replace("₺", "").trim()}
                                            <span className="text-3xl text-slate-800 ml-2">₺</span>
                                        </div>

                                        <div className="inline-block bg-emerald-50 border border-emerald-100 rounded-xl px-6 py-2 mt-2">
                                            <div className="text-emerald-800 font-bold flex items-center gap-2">
                                                <i className="fa-solid fa-wallet"></i>
                                                <span>Toplam Kazanç: {formatCurrency(sonuc.kazanc)}</span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Barkod Süsü */}
                                    <div className="mt-8 opacity-20 flex justify-center gap-1 h-8">
                                        {[...Array(20)].map((_, i) => (
                                            <div key={i} className={`bg-black ${i % 3 === 0 ? 'w-1' : 'w-0.5'}`}></div>
                                        ))}
                                    </div>
                                </div>

                                {/* Detaylı Açıklama */}
                                <div className="bg-blue-50 p-5 rounded-2xl border border-blue-100 text-sm text-blue-800 mt-6 flex gap-3">
                                    <i className="fa-solid fa-circle-info mt-1"></i>
                                    <div>
                                        <strong>Matematiksel Gerçek:</strong>
                                        {ciftIndirim ? (
                                            <span>
                                                %{Number(oran1)} ve %{Number(oran2)} olmak üzere iki indirim uygulandı.
                                                Bu matematiksel olarak <strong>%{Math.round(sonuc.yuzde)}</strong>
                                                toplam indirime eşittir. (%{Number(oran1) + Number(oran2)} değil!)
                                            </span>
                                        ) : (
                                            <span> Ürüne doğrudan <strong>%{oran1}</strong> indirim uygulandı.</span>
                                        )}
                                    </div>
                                </div>

                            </div>
                        ) : (
                            <div className="bg-white rounded-3xl border-2 border-dashed border-rose-200 p-12 flex flex-col items-center justify-center text-center opacity-70 h-full min-h-[400px]">
                                <div className="w-24 h-24 bg-rose-50 rounded-full flex items-center justify-center mb-6 text-4xl animate-pulse">
                                    🛍️
                                </div>
                                <h3 className="text-xl font-bold text-slate-700 mb-2">Alışveriş Zamanı!</h3>
                                <p className="text-slate-400 text-sm max-w-xs mx-auto">
                                    Fiyatı ve indirim oranını girin, gerçekte ne kadar ödeyeceğinizi hemen görün.
                                </p>
                            </div>
                        )}

                    </div>

                </div>

            </div>
        </div>
    );
}