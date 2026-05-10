import Link from "next/link";
import { prisma } from "@/lib/prisma";
import VisitTracker from "@/components/VisitTracker";
import { Metadata } from "next"; // Metadata için import

// --- 1. DİNAMİK METADATA AYARI (SEO İÇİN EKLENDİ) ---
export async function generateMetadata(): Promise<Metadata> {
  const path = "/"; // Bu sayfanın yolu (Anasayfa)

  // Veritabanından SEO verisini çek
  const seo = await prisma.pageSeo.findUnique({
    where: { path: path }
  });

  // Veri varsa onu kullan, yoksa varsayılanları kullan
  return {
    title: seo?.title || "Hesaplıyo.com - En Pratik Hesaplama Araçları",
    description: seo?.description || "KDV, Kredi, Maaş ve daha fazlasını hesaplayın.",
    keywords: seo?.keywords?.split(",") || ["hesaplama", "araçlar", "finans"],
  };
}

// --- 2. VERİ ÇEKME FONKSİYONU ---
async function getLatestPosts() {
  try {
    const posts = await prisma.post.findMany({
      where: { published: true }, // Sadece yayınlanmışları getir
      orderBy: { createdAt: 'desc' }, // En yeniler önce
      take: 2 // Sadece 2 tane al
    });
    return posts;
  } catch (error) {
    console.error("Blog çekme hatası:", error);
    return []; // Hata olursa boş dizi döndür, site çökmesin
  }
}

// --- 3. ANA SAYFA BİLEŞENİ ---
export default async function Home() {
    // Verileri çekelim
    const posts = await getLatestPosts();

    // Öne Çıkan Popüler Araçlar
    const popularTools = [
        { title: "Altın Fiyatları", desc: "Canlı Gram, Çeyrek ve ONS altın.", icon: "fa-medal", href: "/altin-fiyatlari", color: "text-yellow-600", bg: "bg-yellow-50" },
        { title: "Kredi Hesaplama", desc: "Konut, taşıt ve ihtiyaç kredisi.", icon: "fa-calculator", href: "/kredi-hesaplama", color: "text-blue-600", bg: "bg-blue-50" },
        { title: "YKS Puan Hesaplama", desc: "TYT ve AYT puan simülasyonu.", icon: "fa-university", href: "/yks-puan-hesaplama", color: "text-cyan-600", bg: "bg-cyan-50" },
        { title: "Gebelik Hesaplama", desc: "Hafta hafta gebelik takibi.", icon: "fa-baby", href: "/gebelik-hesaplama", color: "text-pink-600", bg: "bg-pink-50" },
        { title: "Maaş Hesaplama", desc: "Brütten nete maaş analizi.", icon: "fa-money-bill-wave", href: "/maas-hesaplama", color: "text-emerald-600", bg: "bg-emerald-50" },
        { title: "Şafak Sayar", desc: "Askerlik şafak ve plaka sorgulama.", icon: "fa-person-military-rifle", href: "/safak-sayar", color: "text-green-700", bg: "bg-[#e8efe8]" },
    ];

    return (
        <div className="min-h-screen bg-[#f8fafc] bg-[radial-gradient(at_0%_0%,rgba(59,130,246,0.05)_0px,transparent_50%),radial-gradient(at_100%_0%,rgba(139,92,246,0.05)_0px,transparent_50%)]">
            
            {/* Ziyaretçi Sayacı */}
            <VisitTracker />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">

                {/* HERO SECTION (Üst Tanıtım) */}
                <div className="text-center max-w-3xl mx-auto mb-16 pt-10">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-xs font-bold mb-6 tracking-wide uppercase">
                        <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse"></span>
                        2026 Güncel Veriler
                    </div>
                    <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 mb-6 leading-tight tracking-tight">
                        Hesaplamanın <br />
                        <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                            En Akıllı Hali.
                        </span>
                    </h1>
                    <p className="text-lg text-slate-500 mb-8 max-w-2xl mx-auto leading-relaxed">
                        İhtiyacın olan 25+ profesyonel araç tek platformda. Finanstan sağlığa, eğitimden astrolojiye kadar her şey burada.
                    </p>

                    {/* Butonlar */}
                    <div className="flex justify-center gap-4">
                        <Link href="/tum-araclar" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3.5 rounded-xl font-bold transition-all shadow-lg shadow-blue-500/30 hover:scale-105 active:scale-95">
                            Tüm Araçları Gör
                        </Link>
                    </div>
                </div>

                <div className="grid lg:grid-cols-12 gap-10">

                    {/* SIDEBAR (Yan Menü) */}
                    <aside className="hidden lg:block lg:col-span-3">
                        <div className="sticky top-28 bg-white rounded-3xl p-6 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.08)] border border-slate-100">
                            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4 ml-2">Hızlı Erişim</h3>
                            <ul className="space-y-1">
                                <li>
                                    <Link href="/kdv-hesaplama" className="flex items-center gap-3 px-4 py-3 bg-blue-50 text-blue-700 rounded-xl font-semibold transition-all hover:bg-blue-100">
                                        <i className="fa-solid fa-wallet"></i> Finans
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/ideal-kilo" className="flex items-center gap-3 px-4 py-3 text-slate-600 hover:bg-emerald-50 hover:text-emerald-700 rounded-xl font-medium transition-all">
                                        <i className="fa-solid fa-heart-pulse"></i> Sağlık
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/not-hesaplama" className="flex items-center gap-3 px-4 py-3 text-slate-600 hover:bg-indigo-50 hover:text-indigo-700 rounded-xl font-medium transition-all">
                                        <i className="fa-solid fa-graduation-cap"></i> Eğitim
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/kelime-sayaci" className="flex items-center gap-3 px-4 py-3 text-slate-600 hover:bg-purple-50 hover:text-purple-700 rounded-xl font-medium transition-all">
                                        <i className="fa-solid fa-wand-magic-sparkles"></i> Pratik
                                    </Link>
                                </li>
                            </ul>
                        </div>
                    </aside>

                    {/* MAIN CONTENT (Ana İçerik) */}
                    <main className="lg:col-span-9">

                        <div className="flex items-center justify-between mb-8">
                            <h2 className="text-2xl font-bold text-slate-900">Popüler Hesaplamalar</h2>
                            <Link href="/tum-araclar" className="text-sm font-semibold text-blue-600 hover:text-blue-700 flex items-center gap-1 group">
                                Tümünü Gör <i className="fa-solid fa-arrow-right group-hover:translate-x-1 transition-transform"></i>
                            </Link>
                        </div>

                        {/* POPÜLER ARAÇLAR GRİD */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
                            {popularTools.map((tool, index) => (
                                <Link key={index} href={tool.href} className="bg-white p-6 rounded-3xl border border-slate-100 flex flex-col items-start gap-4 h-full relative group overflow-hidden hover:-translate-y-1 hover:shadow-[0_20px_25px_-5px_rgba(0,0,0,0.1)] transition-all duration-300">
                                    <div className={`absolute top-0 right-0 w-24 h-24 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-110 ${tool.bg}`}></div>
                                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-xl relative z-10 transition-colors shadow-sm ${tool.bg} ${tool.color} group-hover:bg-opacity-80`}>
                                        <i className={`fa-solid ${tool.icon}`}></i>
                                    </div>
                                    <div className="relative z-10">
                                        <h3 className="font-bold text-slate-900 text-lg mb-1">{tool.title}</h3>
                                        <p className="text-sm text-slate-500 font-medium">{tool.desc}</p>
                                    </div>
                                </Link>
                            ))}
                        </div>

                        {/* BLOG ALANI */}
                        <div className="mt-12 bg-white rounded-3xl p-8 border border-slate-100 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.08)] relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-blue-50 to-transparent rounded-full -mr-16 -mt-16 blur-2xl"></div>

                            <div className="flex items-center justify-between mb-6 relative z-10">
                                <h2 className="text-2xl font-bold text-slate-900">Son Blog Yazıları</h2>
                                <Link href="/blog" className="text-sm font-semibold text-blue-600 hover:text-blue-700 flex items-center gap-1 group">
                                    Tümünü Oku <i className="fa-solid fa-arrow-right group-hover:translate-x-1 transition-transform"></i>
                                </Link>
                            </div>

                            <div className="grid md:grid-cols-2 gap-6 relative z-10">
                                {posts.length === 0 && (
                                    <div className="col-span-2 text-center text-slate-400 py-4 italic">
                                        Henüz blog yazısı eklenmemiş.
                                    </div>
                                )}

                                {posts.map((post: any) => (
                                    <Link key={post.slug} href={`/blog/${post.slug}`} className="flex gap-4 group cursor-pointer hover:bg-slate-50 p-2 rounded-2xl transition-colors">
                                        <div className="w-24 h-24 rounded-2xl bg-slate-100 flex-shrink-0 overflow-hidden relative">
                                            {post.imageUrl ? (
                                                <img src={post.imageUrl} alt={post.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                                            ) : (
                                                <div className="absolute inset-0 bg-blue-50 flex items-center justify-center text-blue-200">
                                                    <i className="fa-regular fa-newspaper text-3xl"></i>
                                                </div>
                                            )}
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-slate-900 text-lg leading-tight group-hover:text-blue-600 transition-colors line-clamp-2">
                                                {post.title}
                                            </h3>
                                            <p className="text-sm text-slate-500 mt-2 line-clamp-2">
                                                {post.excerpt}
                                            </p>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </div>

                    </main>
                </div>
            </div>
        </div>
    );
}