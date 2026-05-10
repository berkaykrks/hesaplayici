"use client";

import { useState } from "react";
import { getDynamicSeo } from "@/lib/seo";

export async function generateMetadata() {
  return await getDynamicSeo("/iban-dogrulama", {
    title: "IBAN Doğrulama ve Çözümleme Aracı",
    description: "IBAN numarasının doğruluğunu kontrol edin. Hangi bankaya ve şubeye ait olduğunu anında öğrenin.",
    keywords: ["iban doğrulama", "iban sorgulama", "iban kontrol", "banka kodu bulma"]
  });
}

export default function IbanDogrulama() {
  // --- STATE'LER ---
  const [iban, setIban] = useState("");
  const [sonuc, setSonuc] = useState<any>(null);
  const [hata, setHata] = useState("");

  // --- BANKA KODLARI VERİTABANI ---
  const bankaListesi: Record<string, string> = {
    "00010": "T.C. Ziraat Bankası",
    "00012": "Türkiye Halk Bankası",
    "00015": "Türkiye Vakıflar Bankası",
    "00046": "Akbank T.A.Ş.",
    "00062": "Garanti BBVA",
    "00064": "Türkiye İş Bankası",
    "00067": "Yapı ve Kredi Bankası",
    "00111": "QNB Finansbank",
    "00134": "Denizbank A.Ş.",
    "00032": "Türk Ekonomi Bankası (TEB)",
    "00099": "ING Bank",
    "00123": "HSBC Bank",
    "00146": "Odea Bank",
    "00203": "Albaraka Türk Katılım Bankası",
    "00205": "Kuveyt Türk Katılım Bankası",
    "00206": "Türkiye Finans Katılım Bankası",
    "00109": "ICBC Turkey Bank",
    "00135": "Anadolubank",
    "00125": "Burgan Bank",
    "00092": "Citibank",
    "00900": "Papara (Elektronik Para)",
    "00059": "Şekerbank",
  };

  // --- IBAN FORMATLAMA ---
  const handleIbanChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let raw = e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, ""); 
    
    if (raw.length > 34) return;

    setIban(raw);
    setHata("");
    setSonuc(null);
  };

  const formatDisplayIban = (val: string) => {
    return val.match(/.{1,4}/g)?.join(" ") || val;
  };

  // --- DOĞRULAMA VE ÇÖZÜMLEME MOTORU ---
  const analizEt = () => {
    const temizIban = iban.replace(/\s/g, "");

    // 1. Uzunluk Kontrolü
    if (temizIban.length !== 26) {
      setHata("Türk IBAN numaraları 26 karakter uzunluğunda olmalıdır.");
      return;
    }

    // 2. Ülke Kodu Kontrolü
    if (!temizIban.startsWith("TR")) {
      setHata("IBAN 'TR' kodu ile başlamalıdır.");
      return;
    }

    // 3. Modulo 97 Algoritması
    const rearrange = temizIban.substring(4) + temizIban.substring(0, 4);
    const numericIban = rearrange.replace(/[A-Z]/g, (char) => (char.charCodeAt(0) - 55).toString());
    
    // *** DÜZELTME BURADA YAPILDI ***
    // '97n' yerine 'BigInt(97)' kullanıldı
    const mod97 = BigInt(numericIban) % BigInt(97);

    // '1n' yerine 'BigInt(1)' kullanıldı
    if (mod97 !== BigInt(1)) {
      setHata("Girdiğiniz IBAN numarası geçersiz (Doğrulama kodu hatalı).");
      return;
    }

    // 4. Banka Çözümleme
    const bankaKodu = temizIban.substring(4, 9);
    const bankaAdi = bankaListesi[bankaKodu] || "Bilinmeyen Banka / Diğer";
    const hesapNo = temizIban.substring(10); 

    setSonuc({
      gecerli: true,
      bankaKodu: bankaKodu,
      bankaAdi: bankaAdi,
      hesapNo: formatDisplayIban(hesapNo),
      tamIban: formatDisplayIban(temizIban)
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 pt-32 pb-12 px-4">
      <div className="max-w-4xl mx-auto">
        
        {/* Başlık */}
        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-2">
            IBAN Doğrulama & Çözümleme
          </h1>
          <p className="text-slate-500 max-w-2xl mx-auto">
            IBAN numarasının geçerliliğini kontrol edin ve hangi bankaya ait olduğunu anında öğrenin.
          </p>
        </div>

        {/* --- GİRİŞ KARTI --- */}
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 mb-8">
            <div className="mb-6">
                <label className="block text-sm font-bold text-slate-700 mb-2">IBAN Numarası</label>
                <div className="relative">
                    <input
                        type="text"
                        placeholder="TR00 0000 0000 0000 0000 0000 00"
                        value={formatDisplayIban(iban)}
                        onChange={handleIbanChange}
                        maxLength={32}
                        className={`w-full pl-14 pr-4 py-4 bg-slate-50 border rounded-2xl text-xl font-mono font-bold text-slate-900 focus:outline-none focus:ring-4 transition-all uppercase placeholder:text-slate-300 ${hata ? 'border-rose-300 focus:ring-rose-100' : 'border-slate-200 focus:ring-blue-100 focus:border-blue-400'}`}
                    />
                    <div className="absolute left-0 top-0 bottom-0 w-12 bg-slate-200 rounded-l-2xl flex items-center justify-center font-bold text-slate-600 border-r border-slate-300">
                        TR
                    </div>
                </div>
                {hata && (
                    <div className="mt-3 flex items-center gap-2 text-rose-600 text-sm font-bold animate-pulse">
                        <i className="fa-solid fa-circle-exclamation"></i>
                        {hata}
                    </div>
                )}
            </div>

            <button
                onClick={analizEt}
                disabled={iban.length < 10}
                className="w-full py-4 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-bold rounded-xl shadow-lg shadow-blue-600/30 transition-all flex items-center justify-center gap-2"
            >
                <i className="fa-solid fa-magnifying-glass"></i>
                SORGULA
            </button>
        </div>

        {/* --- SONUÇ KARTI --- */}
        {sonuc && (
            <div className="bg-white rounded-3xl border border-slate-100 shadow-xl overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="bg-emerald-500 text-white p-4 flex items-center justify-center gap-2">
                    <i className="fa-solid fa-circle-check text-xl"></i>
                    <span className="font-bold text-lg">IBAN GEÇERLİ</span>
                </div>

                <div className="p-8">
                    <div className="flex flex-col md:flex-row items-center gap-6 mb-8">
                        <div className="w-20 h-20 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center text-4xl shadow-sm border border-blue-100">
                            <i className="fa-solid fa-building-columns"></i>
                        </div>
                        
                        <div className="text-center md:text-left flex-1">
                            <h3 className="text-slate-400 text-sm font-bold uppercase mb-1">Banka Adı</h3>
                            <div className="text-2xl md:text-3xl font-extrabold text-slate-900">
                                {sonuc.bankaAdi}
                            </div>
                            <div className="mt-2 inline-flex items-center gap-2 bg-slate-100 px-3 py-1 rounded-full text-xs font-bold text-slate-600">
                                <i className="fa-solid fa-hashtag"></i> Banka Kodu: {sonuc.bankaKodu}
                            </div>
                        </div>
                    </div>

                    <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200 border-dashed relative">
                        <div className="absolute top-0 right-0 bg-slate-200 text-slate-600 text-[10px] font-bold px-2 py-1 rounded-bl-lg">
                            HESAP DETAYI
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <span className="block text-xs text-slate-400 font-bold uppercase mb-1">Formatlı IBAN</span>
                                <span className="font-mono font-bold text-slate-800 text-lg break-all">
                                    {sonuc.tamIban}
                                </span>
                            </div>
                            <div>
                                <span className="block text-xs text-slate-400 font-bold uppercase mb-1">Hesap Numarası</span>
                                <span className="font-mono font-bold text-slate-800 text-lg">
                                    {sonuc.hesapNo}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        )}

        {/* SEO Metni */}
        <div className="mt-16 border-t border-slate-200 pt-10">
             <h2 className="text-2xl font-bold text-slate-900 mb-4">IBAN Nedir ve Nasıl Doğrulanır?</h2>
             <div className="prose prose-slate text-slate-500 max-w-none">
                <p>
                    <strong>IBAN (International Bank Account Number):</strong> Uluslararası Banka Hesap Numarası, para transferlerinin hatasız ve hızlı gerçekleşmesi için geliştirilmiş standart bir numaralandırma sistemidir.
                </p>
                <p>
                    Türkiye'de IBAN 26 hanelidir ve "TR" kodu ile başlar. İlk 2 hane ülke kodu, sonraki 2 hane doğrulama kodu, sonraki 5 hane banka kodu ve kalan 17 hane hesap numarasını içerir.
                </p>
                <p>
                    HesapPro IBAN aracı, <strong>Mod-97-10</strong> algoritmasını kullanarak IBAN numarasının matematiksel geçerliliğini test eder ve banka kodunu veritabanından sorgulayarak banka ismini getirir.
                </p>
             </div>
        </div>

      </div>
    </div>
  );
}