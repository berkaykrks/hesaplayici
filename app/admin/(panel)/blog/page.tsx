import Link from "next/link";
import { prisma } from "@/lib/prisma";
import DeletePostButton from "@/components/admin/DeletePostButton"; 

// --- BU İKİ SATIRI MUTLAKA EKLE (LİSTE HER ZAMAN GÜNCEL KALSIN) ---
export const dynamic = 'force-dynamic';
export const revalidate = 0;
// ------------------------------------------------------------------

export default async function BlogListPage() {
  // Veritabanından en yeni yazıları çek
  const posts = await prisma.post.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="space-y-6">
      
      {/* Üst Başlık ve Ekle Butonu */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Blog Yazıları</h2>
          <p className="text-slate-500">Tüm içeriklerini buradan yönetebilirsin.</p>
        </div>
        <Link 
          href="/admin/blog/new" 
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl font-bold transition-all flex items-center gap-2 shadow-lg shadow-blue-200"
        >
          <i className="fa-solid fa-plus"></i> Yeni Yazı Ekle
        </Link>
      </div>

      {/* Yazı Listesi Tablosu */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        
        {posts.length === 0 ? (
          // Hiç yazı yoksa gösterilecek kısım
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center text-slate-300 text-3xl mx-auto mb-4">
              <i className="fa-solid fa-file-pen"></i>
            </div>
            <h3 className="text-slate-800 font-bold">Henüz yazı yok</h3>
            <p className="text-slate-500 text-sm mt-1">İlk içeriğini ekleyerek başla!</p>
          </div>
        ) : (
          // Yazı varsa tabloyu göster
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100 text-slate-500 text-xs uppercase tracking-wider">
                <th className="p-4 font-bold">Kapak</th>
                <th className="p-4 font-bold">Başlık</th>
                <th className="p-4 font-bold">Kategori</th>
                <th className="p-4 font-bold">Tarih</th>
                <th className="p-4 font-bold text-right">İşlemler</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {posts.map((post: any) => (
                <tr key={post.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="p-4 w-20">
                    <div className="w-12 h-12 bg-slate-200 rounded-lg overflow-hidden border border-slate-100">
                      {post.imageUrl ? (
                        <img src={post.imageUrl} alt="" className="w-full h-full object-cover" />
                      ) : (
                        <div className="flex items-center justify-center h-full text-slate-400 bg-slate-100">
                          <i className="fa-regular fa-image"></i>
                        </div>
                      )}
                    </div>
                  </td>
                  <td className="p-4 font-medium text-slate-700">{post.title}</td>
                  <td className="p-4">
                    <span className="bg-blue-50 text-blue-600 px-2 py-1 rounded text-xs font-bold">
                      {post.category}
                    </span>
                  </td>
                  <td className="p-4 text-sm text-slate-500">
                    {new Date(post.createdAt).toLocaleDateString("tr-TR")}
                  </td>
                  <td className="p-4 text-right">
                    <div className="flex justify-end items-center gap-2">
                        {/* Düzenle Butonu */}
                        <Link href={`/admin/blog/${post.id}`} className="w-8 h-8 flex items-center justify-center rounded-lg text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition-all">
                        <i className="fa-solid fa-pen-to-square text-lg"></i>
                        </Link>
                        
                        {/* Silme Butonu */}
                        <DeletePostButton id={post.id} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

    </div>
  );
}