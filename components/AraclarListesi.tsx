"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";

// Renk haritası
const colors: any = {
  blue: "bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white",
  rose: "bg-rose-50 text-rose-600 hover:bg-rose-600 hover:text-white",
  green: "bg-green-50 text-green-600 hover:bg-green-600 hover:text-white",
  indigo: "bg-indigo-50 text-indigo-600 hover:bg-indigo-600 hover:text-white",
  pink: "bg-pink-50 text-pink-600 hover:bg-pink-600 hover:text-white",
  orange: "bg-orange-50 text-orange-600 hover:bg-orange-600 hover:text-white",
  teal: "bg-teal-50 text-teal-600 hover:bg-teal-600 hover:text-white",
  purple: "bg-purple-50 text-purple-600 hover:bg-purple-600 hover:text-white",
  emerald: "bg-emerald-50 text-emerald-600 hover:bg-emerald-600 hover:text-white",
  cyan: "bg-cyan-50 text-cyan-600 hover:bg-cyan-600 hover:text-white",
  sky: "bg-sky-50 text-sky-600 hover:bg-sky-600 hover:text-white",
  red: "bg-red-50 text-red-600 hover:bg-red-600 hover:text-white",
};

// Bu bileşen veriyi prop olarak alır
export default function AraclarListesi({ araclar }: { araclar: any[] }) {
  const searchParams = useSearchParams();
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const query = searchParams.get("q");
    if (query) {
      setSearchTerm(query);
    }
  }, [searchParams]);

  // Filtreleme Mantığı
  const filteredAraclar = araclar.filter((arac) =>
    arac.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    arac.desc.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-50 py-28 px-4">
      <div className="max-w-7xl mx-auto">
        
        {/* BAŞLIK */}
        <div className="text-center mb-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight">
                Tüm Hesaplama <span className="text-blue-600">Araçları</span>
            </h1>
            <p className="text-lg text-slate-500 max-w-2xl mx-auto">
                Hayatınızı kolaylaştıracak 25+ farklı hesaplama aracı tek bir yerde.
            </p>
        </div>

        {/* ARAMA INPUTU */}
        <div className="max-w-md mx-auto mb-12 relative group animate-in zoom-in-95 duration-500 delay-150">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <i className="fa-solid fa-magnifying-glass text-slate-400 group-focus-within:text-blue-500 transition-colors duration-300 text-lg"></i>
            </div>
            
            <input
                type="text"
                className="block w-full pl-12 pr-12 py-4 bg-white border border-slate-200 rounded-2xl text-slate-900 placeholder-slate-400 shadow-sm focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all duration-300 text-lg font-medium"
                placeholder="Araç ara (örn: Altın, Kredi, Gebelik...)"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
            />

            {searchTerm && (
                <button 
                    onClick={() => setSearchTerm("")}
                    className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-400 hover:text-rose-500 transition-colors cursor-pointer"
                >
                    <i className="fa-solid fa-circle-xmark text-xl"></i>
                </button>
            )}
        </div>

        {/* LİSTE */}
        {filteredAraclar.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 animate-in fade-in duration-700">
                {filteredAraclar.map((arac, index) => (
                    // BURADA KONTROL YAPIYORUZ: Aktif mi Pasif mi?
                    !arac.isActive ? (
                        // --- PASİF KART (BAKIMDA) ---
                        <div key={index} className="group bg-slate-100 p-6 rounded-3xl border border-slate-200 flex flex-col gap-4 relative overflow-hidden opacity-75 grayscale cursor-not-allowed">
                             {/* Bakımda Etiketi */}
                             <div className="absolute top-3 right-3 bg-slate-500 text-white text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider z-10">
                                <i className="fa-solid fa-screwdriver-wrench mr-1"></i> Bakımda
                             </div>

                             <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl bg-slate-200 text-slate-400`}>
                                <i className={`fa-solid ${arac.icon}`}></i>
                            </div>
                            <div>
                                <h3 className="font-bold text-slate-500 text-lg">{arac.title}</h3>
                                <p className="text-sm text-slate-400 mt-1">Şu an güncelleniyor.</p>
                            </div>
                        </div>
                    ) : (
                        // --- AKTİF KART (LİNK) ---
                        <Link key={index} href={arac.link || "#"} className="group bg-white p-6 rounded-3xl border border-slate-100 hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] hover:-translate-y-1 transition-all duration-300 flex flex-col gap-4 relative overflow-hidden">
                            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl transition-colors duration-300 ${colors[arac.color]}`}>
                                <i className={`fa-solid ${arac.icon}`}></i>
                            </div>
                            <div>
                                <h3 className="font-bold text-slate-900 text-lg group-hover:text-blue-600 transition-colors">{arac.title}</h3>
                                <p className="text-sm text-slate-500 mt-1">{arac.desc}</p>
                            </div>
                            {/* Dekoratif Arka Plan Efekti */}
                            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-slate-50 to-transparent rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-500 pointer-events-none opacity-50"></div>
                        </Link>
                    )
                ))}
            </div>
        ) : (
            <div className="text-center py-12 animate-in zoom-in-95 duration-300">
                <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-400 text-3xl">
                    <i className="fa-solid fa-face-frown-open"></i>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">Sonuç Bulunamadı</h3>
                <p className="text-slate-500">
                    "{searchTerm}" ile ilgili bir hesaplama aracı bulamadık.
                </p>
                <button 
                    onClick={() => setSearchTerm("")}
                    className="mt-6 text-blue-600 font-semibold hover:text-blue-700 hover:underline"
                >
                    Aramayı Temizle
                </button>
            </div>
        )}

      </div>
    </div>
  );
}