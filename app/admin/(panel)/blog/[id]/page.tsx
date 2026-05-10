"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function EditPostPage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter();
  const [postId, setPostId] = useState<string>("");

  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false); // Yükleme durumu

  const [formData, setFormData] = useState({
    title: "",
    slug: "",
    imageUrl: "",
    category: "Genel",
    content: "",
  });

  // Params'ı güvenli şekilde al
  useEffect(() => {
    async function resolveParams() {
      const resolvedParams = await params;
      setPostId(resolvedParams.id);
    }
    resolveParams();
  }, [params]);

  // Verileri Çek
  useEffect(() => {
    if (!postId) return;

    const fetchPost = async () => {
      try {
        const res = await fetch(`/api/blog/${postId}`);
        if (!res.ok) throw new Error("Yazı bulunamadı");

        const data = await res.json();
        setFormData({
          title: data.title,
          slug: data.slug,
          imageUrl: data.imageUrl || "",
          category: data.category,
          content: data.content
        });
      } catch (error) {
        alert("Yazı yüklenemedi!");
        router.push("/admin/blog");
      } finally {
        setLoading(false);
      }
    };

    fetchPost();
  }, [postId, router]);

  // Güncelleme İşlemi
  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch(`/api/blog/${postId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) throw new Error("Güncelleme başarısız");

      router.push("/admin/blog");
      router.refresh();
    } catch (error) {
      alert("Hata oluştu: Güncelleme yapılamadı.");
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="p-10 text-center text-slate-500"><i className="fa-solid fa-spinner fa-spin mr-2"></i>Yükleniyor...</div>;

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-bold text-slate-800">Yazıyı Düzenle</h2>
        <Link href="/admin/blog" className="text-slate-500 hover:text-slate-800 flex items-center gap-2">
          <i className="fa-solid fa-arrow-left"></i> Vazgeç
        </Link>
      </div>

      <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
        <form onSubmit={handleUpdate} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Başlık</label>
              <input
                type="text"
                required
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full p-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">URL (Slug)</label>
              <input
                type="text"
                required
                value={formData.slug}
                onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none text-slate-600"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Kategori</label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full p-3 border border-slate-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="Genel">Genel</option>
                <option value="Finans">Finans</option>
                <option value="Sağlık">Sağlık</option>
                <option value="Eğitim">Eğitim</option>
                <option value="Teknoloji">Teknoloji</option>
              </select>
            </div>

            {/* --- FOTOĞRAF YÜKLEME ALANI (EDIT SAYFASI İÇİN) --- */}
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Kapak Fotoğrafı</label>
              <div className="flex items-center gap-4 border border-slate-200 rounded-xl p-2 bg-slate-50">
                {/* Önizleme */}
                {formData.imageUrl ? (
                  <div className="relative w-16 h-16 rounded-lg overflow-hidden border border-slate-200 shadow-sm group shrink-0">
                    <img
                      src={formData.imageUrl ? `${formData.imageUrl}?v=${Date.now()}` : ""}
                      alt="Kapak"
                      className="w-full h-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, imageUrl: "" })}
                      className="absolute inset-0 bg-black/50 text-white opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center font-bold text-xs"
                    >
                      Sil
                    </button>
                  </div>
                ) : (
                  <div className="w-16 h-16 rounded-lg bg-white border-2 border-dashed border-slate-300 flex items-center justify-center text-slate-400 shrink-0">
                    <i className="fa-regular fa-image text-xl"></i>
                  </div>
                )}

                {/* Buton */}
                <div className="flex-1">
                  <input
                    type="file"
                    accept="image/*"
                    id="edit-post-file"
                    className="hidden"
                    disabled={uploading}
                    onChange={async (e) => {
                      if (!e.target.files?.[0]) return;
                      setUploading(true);
                      const file = e.target.files[0];
                      const uploadData = new FormData();
                      uploadData.append("file", file);

                      try {
                        const res = await fetch("/api/upload", { method: "POST", body: uploadData });
                        const data = await res.json();
                        if (data.success) {
                          setFormData({ ...formData, imageUrl: data.url });
                        } else {
                          alert("Yükleme başarısız!");
                        }
                      } catch (err) {
                        alert("Hata oluştu.");
                      } finally {
                        setUploading(false);
                      }
                    }}
                  />
                  <label
                    htmlFor="edit-post-file"
                    className={`cursor-pointer block text-center w-full bg-white border border-slate-300 text-slate-700 font-bold py-2 px-4 rounded-lg hover:bg-slate-50 transition-colors shadow-sm text-sm ${uploading ? 'opacity-50 cursor-not-allowed' : ''}`}
                  >
                    {uploading ? <i className="fa-solid fa-spinner fa-spin"></i> : <><i className="fa-solid fa-cloud-arrow-up mr-2"></i> Fotoğraf Seç</>}
                  </label>
                </div>
              </div>
            </div>
            {/* ------------------------------------------- */}
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">İçerik</label>
            <textarea
              rows={12}
              required
              value={formData.content}
              onChange={(e) => setFormData({ ...formData, content: e.target.value })}
              className="w-full p-4 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            ></textarea>
          </div>

          <div className="pt-4 border-t border-slate-100 flex justify-end">
            <button type="submit" disabled={loading || uploading} className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-xl transition-all shadow-lg shadow-blue-200 disabled:opacity-50">
              {loading ? <i className="fa-solid fa-spinner fa-spin"></i> : <><i className="fa-solid fa-floppy-disk mr-2"></i> Değişiklikleri Kaydet</>}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}