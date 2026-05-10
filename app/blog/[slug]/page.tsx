import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";

export const dynamic = 'force-dynamic';
export const revalidate = 0;

type Props = {
  params: Promise<{ slug: string }>;
};

// 1. Meta Etiketleri (Google'da güzel görünsün diye)
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const post = await prisma.post.findUnique({ where: { slug } });
  
  if (!post) return { title: "Yazı Bulunamadı" };

  return {
    title: `${post.title} - HesapPro Blog`,
    description: post.content.substring(0, 160), // İlk 160 karakter
  };
}

// 2. Sayfa İçeriği
export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;

  // Veritabanından yazıyı bul
  const post = await prisma.post.findUnique({
    where: { slug: slug },
  });

  // Yazı yoksa 404 sayfasına at
  if (!post) {
    notFound();
  }

  // Görüntülenme sayısını artır (Basit sayaç)
  // (Burası Server Component olduğu için useEffect kullanamayız, 
  // ama her sayfa açılışında veritabanına +1 yazabiliriz. 
  // Performans için şimdilik bunu geçiyoruz veya basitçe update atıyoruz)
  await prisma.post.update({
    where: { id: post.id },
    data: { views: { increment: 1 } }
  });

  return (
    <div className="min-h-screen bg-slate-50 pt-32 pb-20 px-4 sm:px-6">
      
      {/* Okuma Alanı (Daraltılmış Container) */}
      <article className="max-w-3xl mx-auto bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
        
        {/* Kapak Resmi */}
        {post.imageUrl && (
          <div className="h-64 sm:h-96 w-full relative">
            <img 
              src={post.imageUrl} 
              alt={post.title} 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
            <div className="absolute bottom-6 left-6 text-white">
               <span className="bg-blue-600 text-xs font-bold px-3 py-1 rounded-lg mb-3 inline-block">
                 {post.category}
               </span>
            </div>
          </div>
        )}

        <div className="p-8 sm:p-12">
          {/* Başlık ve Tarih */}
          <div className="mb-8 border-b border-slate-100 pb-8">
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 leading-tight mb-4">
              {post.title}
            </h1>
            <div className="flex items-center gap-4 text-sm text-slate-500">
              <span className="flex items-center gap-2">
                <i className="fa-regular fa-calendar"></i>
                {new Date(post.createdAt).toLocaleDateString("tr-TR", { 
                  year: 'numeric', month: 'long', day: 'numeric' 
                })}
              </span>
              <span className="flex items-center gap-2">
                <i className="fa-regular fa-eye"></i>
                {post.views + 1} Okunma
              </span>
            </div>
          </div>

          {/* Yazı İçeriği */}
          <div className="prose prose-lg prose-slate max-w-none text-slate-700 leading-loose whitespace-pre-line">
            {/* whitespace-pre-line: Satır başlarını korur */}
            {post.content}
          </div>

        </div>

        {/* Alt Kısım: Paylaş & Geri Dön */}
        <div className="bg-slate-50 p-8 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-6">
          <Link 
            href="/blog" 
            className="text-slate-600 font-bold hover:text-blue-600 flex items-center gap-2 transition-colors"
          >
            <i className="fa-solid fa-arrow-left"></i> Tüm Yazılara Dön
          </Link>

          <div className="flex items-center gap-3">
             <span className="text-sm font-bold text-slate-400">Paylaş:</span>
             <button className="w-10 h-10 bg-white rounded-full shadow-sm text-blue-500 flex items-center justify-center hover:bg-blue-500 hover:text-white transition-colors">
               <i className="fa-brands fa-twitter"></i>
             </button>
             <button className="w-10 h-10 bg-white rounded-full shadow-sm text-blue-700 flex items-center justify-center hover:bg-blue-700 hover:text-white transition-colors">
               <i className="fa-brands fa-facebook"></i>
             </button>
             <button className="w-10 h-10 bg-white rounded-full shadow-sm text-green-500 flex items-center justify-center hover:bg-green-500 hover:text-white transition-colors">
               <i className="fa-brands fa-whatsapp"></i>
             </button>
          </div>
        </div>

      </article>
    </div>
  );
}