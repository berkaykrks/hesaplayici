import Link from "next/link";

interface ToolLayoutProps {
  title: string;          // Aracın adı (Örn: KDV Hesaplama)
  icon: string;          // FontAwesome ikon kodu (Örn: fa-calculator)
  description?: string;  // Kısa açıklama
  children: React.ReactNode; // Buraya hesaplama motoru (inputlar) gelecek
  rightContent?: React.ReactNode; // Sağ taraftaki SEO/Bilgi yazısı
}

export default function ToolLayout({ title, icon, description, children, rightContent }: ToolLayoutProps) {
  return (
    <div className="min-h-screen bg-slate-50 py-10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Breadcrumb (Navigasyon Yolu) */}
        <div className="mb-6 flex items-center gap-2 text-sm text-slate-500">
          <Link href="/" className="hover:text-blue-600 transition-colors">Ana Sayfa</Link>
          <i className="fa-solid fa-chevron-right text-xs"></i>
          <span className="text-slate-900 font-semibold">{title}</span>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
            
          {/* SOL TARA: Hesaplama Alanı */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-slate-100">
                
                {/* Başlık ve İkon */}
                <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center text-lg">
                        <i className={`fa-solid ${icon}`}></i>
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold text-slate-900">{title}</h1>
                        {description && <p className="text-slate-500 text-sm">{description}</p>}
                    </div>
                </div>

                {/* BURASI DEĞİŞKEN ALAN (MOTOR BURAYA GELECEK) */}
                <div className="space-y-6">
                    {children}
                </div>
            </div>
          </div>

          {/* SAĞ TARAF: Bilgi ve SEO Alanı */}
          <div className="lg:col-span-1">
             <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 sticky top-24">
                <h3 className="font-bold text-slate-900 mb-4 border-b border-slate-100 pb-2">Bilgi Köşesi</h3>
                <div className="space-y-4 text-sm text-slate-600 leading-relaxed">
                    {rightContent ? rightContent : (
                        <p>Bu hesaplama aracı ile işlemlerinizi hızlı ve kolay bir şekilde yapabilirsiniz. Sonuçlar bilgilendirme amaçlıdır.</p>
                    )}
                    
                    <div className="mt-4 p-4 bg-blue-50 rounded-xl text-blue-800 text-xs font-semibold">
                        <i className="fa-solid fa-circle-info mr-2"></i>
                        HesapPro ile en güncel verilerle hesaplama yapıyorsunuz.
                    </div>
                </div>
             </div>
          </div>

        </div>
      </div>
    </div>
  );
}