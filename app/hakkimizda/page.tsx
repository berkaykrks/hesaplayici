import React from "react";
import { getDynamicSeo } from "@/lib/seo";

export async function generateMetadata() {
  return await getDynamicSeo("/hakkimizda", {
    title: "Hakkımızda - Hesaplıyo.com",
    description: "HesapPro'nun kuruluş amacı, vizyonu ve ekibimiz hakkında bilgi alın. Hayatı kolaylaştıran hesaplama araçları.",
    keywords: ["hakkımızda", "biz kimiz", "hesaplıyo"]
  });
}

export default function Hakkimizda() {
  return (
    // pt-32: Navbar'ın altından başlaması için eklenen kritik boşluk
    <div className="min-h-screen bg-slate-50 pt-32 pb-12 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        
        {/* Üst Başlık Bölümü */}
        <div className="text-center mb-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">
            Hesaplamanın En Güvenilir Adresi
          </h1>
          <p className="text-lg text-slate-500 max-w-3xl mx-auto leading-relaxed">
            Teknolojiyi finansal ve günlük hesaplamalarla birleştirerek, karmaşık formülleri 
            herkes için anlaşılır ve ulaşılabilir kılıyoruz.
          </p>
        </div>

        {/* Ana İçerik Kartı */}
        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-slate-100 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-100">
          
          {/* Biz Kimiz? */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Biz Kimiz?</h2>
            <p className="text-slate-600 leading-relaxed">
              HesapPro, 2026 yılında kullanıcıların günlük hayatta ihtiyaç duyduğu matematiksel, finansal ve 
              sağlıkla ilgili hesaplamaları saniyeler içinde yapabilmesi amacıyla kurulmuştur. Geleneksel hesap 
              makinelerinin hantallığından uzak, modern arayüzümüz ve <strong>Next.js</strong> altyapımız ile Türkiye'nin en hızlı 
              hesaplama platformu olmayı hedefliyoruz.
            </p>
          </div>

          {/* Özellik Kutucukları (Grid) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {/* Kutu 1 */}
            <div className="bg-blue-50/50 p-6 rounded-2xl border border-blue-100 text-center hover:bg-blue-50 transition-colors">
              <div className="w-12 h-12 mx-auto bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-3">
                <i className="fa-solid fa-bolt text-xl"></i>
              </div>
              <h3 className="font-bold text-slate-900 mb-1">Hızlı Sonuç</h3>
              <p className="text-sm text-slate-500">Bekleme yapmayan altyapımız.</p>
            </div>

            {/* Kutu 2 */}
            <div className="bg-green-50/50 p-6 rounded-2xl border border-green-100 text-center hover:bg-green-50 transition-colors">
              <div className="w-12 h-12 mx-auto bg-green-100 text-green-600 rounded-xl flex items-center justify-center mb-3">
                <i className="fa-solid fa-shield-halved text-xl"></i>
              </div>
              <h3 className="font-bold text-slate-900 mb-1">Güvenilir Veri</h3>
              <p className="text-sm text-slate-500">Resmi formüllere uygun.</p>
            </div>

            {/* Kutu 3 */}
            <div className="bg-purple-50/50 p-6 rounded-2xl border border-purple-100 text-center hover:bg-purple-50 transition-colors">
              <div className="w-12 h-12 mx-auto bg-purple-100 text-purple-600 rounded-xl flex items-center justify-center mb-3">
                <i className="fa-solid fa-mobile-screen text-xl"></i>
              </div>
              <h3 className="font-bold text-slate-900 mb-1">%100 Mobil</h3>
              <p className="text-sm text-slate-500">Her cihazda kusursuz.</p>
            </div>
          </div>

          {/* Neden Bizi Seçmelisiniz? */}
          <div>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Neden Bizi Seçmelisiniz?</h2>
            <p className="text-slate-600 leading-relaxed">
              İnternet dünyasında yüzlerce hesaplama aracı olabilir. Ancak biz, kullanıcı deneyimini (UX) merkeze 
              koyan tasarımımız ve reklama boğulmamış sade yapımızla fark yaratıyoruz. Finansal verileriniz bizimle 
              güvende kalır, sunucularımızda saklanmaz.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}