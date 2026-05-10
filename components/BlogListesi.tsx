import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { getDynamicSeo } from "@/lib/seo";

export async function generateMetadata() {
  return await getDynamicSeo("/blog", {
    title: "Blog ve Rehberler - Hesaplıyo.com",
    description: "Ekonomi, finans, sağlık ve eğitim üzerine güncel makaleler, rehberler ve ipuçları.",
    keywords: ["blog", "ekonomi haberleri", "finans rehberi", "pratik bilgiler"]
  });
}

// ... Altına sayfanın kendi kodları gelecek

// Sayfa Başlığı ve Açıklaması (SEO için)
export const metadata = {
  title: "Blog & Rehber - Hesaplıyo.com",
  description: "Finans, sağlık ve eğitim konularında güncel hesaplama rehberleri ve ipuçları.",
};

export default async function BlogPage() {
  // Veritabanından YAYINLANMIŞ yazıları çek
  const posts = await prisma.post.findMany({
    where: { published: true }, // Sadece yayınlananları getir
    orderBy: { createdAt: "desc" }, // En yeni en üstte
  });

  return (
    <div className="min-h-screen bg-slate-50 pt-32 pb-20 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Başlık Alanı */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight">
            Blog ve <span className="text-blue-600">Rehber</span>
          </h1>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto leading-relaxed">
            Hesaplamalar, finansal ipuçları ve hayatınızı kolaylaştıracak pratik bilgiler burada.
          </p>
        </div>

        {/* Yazı Listesi (Grid) */}
        {posts.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-3xl shadow-sm border border-slate-100">
            <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center text-slate-300 text-4xl mx-auto mb-6">
              <i className="fa-regular fa-newspaper"></i>
            </div>
            <h3 className="text-xl font-bold text-slate-800">Henüz yazı eklenmemiş</h3>
            <p className="text-slate-500 mt-2">Çok yakında harika içeriklerle buradayız!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post: any) => (
              <article 
                key={post.id} 
                className="bg-white rounded-2xl shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-slate-100 overflow-hidden flex flex-col h-full group"
              >
                {/* Resim Alanı */}
                <Link href={`/blog/${post.slug}`} className="block relative h-56 overflow-hidden bg-slate-200">
                  {post.imageUrl ? (
                    <img 
                      src={post.imageUrl} 
                      alt={post.title} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-slate-400 bg-slate-100">
                      <i className="fa-regular fa-image text-4xl"></i>
                    </div>
                  )}
                  {/* Kategori Etiketi */}
                  <div className="absolute top-4 left-4">
                    <span className="bg-white/90 backdrop-blur-sm text-blue-600 text-xs font-bold px-3 py-1.5 rounded-lg shadow-sm">
                      {post.category}
                    </span>
                  </div>
                </Link>

                {/* İçerik */}
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-center gap-2 text-xs text-slate-400 mb-3">
                    <i className="fa-regular fa-calendar"></i>
                    <span>{new Date(post.createdAt).toLocaleDateString("tr-TR")}</span>
                  </div>
                  
                  <Link href={`/blog/${post.slug}`} className="block mb-3">
                    <h2 className="text-xl font-bold text-slate-800 group-hover:text-blue-600 transition-colors line-clamp-2">
                      {post.title}
                    </h2>
                  </Link>
                  
                  <p className="text-slate-500 text-sm line-clamp-3 mb-6 flex-1">
                    {post.content} 
                  </p>

                  <Link 
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center text-sm font-bold text-blue-600 hover:text-blue-800 transition-colors"
                  >
                    Devamını Oku <i className="fa-solid fa-arrow-right ml-2 text-xs"></i>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}