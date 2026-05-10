"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function NewPostPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false); // Resim yükleniyor mu?

  const [formData, setFormData] = useState({
    title: "",
    slug: "",
    imageUrl: "",
    category: "Genel",
    content: "",
  });

  // Başlık değişince Slug'ı otomatik oluştur
  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const title = e.target.value;
    const slug = title
      .toLowerCase()
      .replace(/ğ/g, "g")
      .replace(/ü/g, "u")
      .replace(/ş/g, "s")
      .replace(/ı/g, "i")
      .replace(/ö/g, "o")
      .replace(/ç/g, "c")
      .replace(/[^a-z0-9\s-]/g, "")
      .trim()
      .replace(/\s+/g, "-");

    setFormData({ ...formData, title: title, slug: slug });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("/api/blog", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.error || "Bir hata oluştu");
        setLoading(false);
        return;
      }

      router.push("/admin/blog");
      router.refresh();
    } catch (error) {
      console.error(error);
      alert("Beklenmedik bir hata oluştu.");
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Üst Kısım */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Yeni Yazı Ekle</h2>
          <p className="text-slate-500">Bloguna taze bir içerik ekle.</p>
        </div>
        <Link
          href="/admin/blog"
          className="text-slate-500 hover:text-slate-800 transition-colors flex items-center gap-2"
        >
          <i className="fa-solid fa-arrow-left"></i> Geri Dön
        </Link>
      </div>

      {/* Form */}
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
        <form onSubmit={handleSubmit} className="space-y-6">

          {/* Başlık ve Slug */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Başlık</label>
              <input
                type="text"
                required
                value={formData.title}
                onChange={handleTitleChange}
                placeholder="Örn: 2024 Altın Fiyatları Ne Olacak?"
                className="w-full p-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">URL (Slug)</label>
              <input
                type="text"
                required
                value={formData.slug}
                onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-500 focus:outline-none"
              />
            </div>
          </div>

          {/* Kategori ve RESİM YÜKLEME */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Kategori</label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full p-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
              >
                <option value="Genel">Genel</option>
                <option value="Finans">Finans</option>
                <option value="Sağlık">Sağlık</option>
                <option value="Eğitim">Eğitim</option>
                <option value="Teknoloji">Teknoloji</option>
              </select>
            </div>

            {/* --- FOTOĞRAF YÜKLEME ALANI (GÜNCELLENDİ) --- */}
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
                    id="new-post-file"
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
                    htmlFor="new-post-file"
                    className={`cursor-pointer block text-center w-full bg-white border border-slate-300 text-slate-700 font-bold py-2 px-4 rounded-lg hover:bg-slate-50 transition-colors shadow-sm text-sm ${uploading ? 'opacity-50 cursor-not-allowed' : ''}`}
                  >
                    {uploading ? <i className="fa-solid fa-spinner fa-spin"></i> : <><i className="fa-solid fa-cloud-arrow-up mr-2"></i> Fotoğraf Seç</>}
                  </label>
                </div>
              </div>
            </div>
            {/* ------------------------------------------- */}
          </div>

          {/* İçerik Alanı */}
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">İçerik</label>
            <textarea
              rows={12}
              required
              value={formData.content}
              onChange={(e) => setFormData({ ...formData, content: e.target.value })}
              placeholder="Yazını buraya yazmaya başla..."
              className="w-full p-4 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 leading-relaxed"
            ></textarea>
          </div>

          {/* Kaydet Butonu */}
          <div className="pt-4 border-t border-slate-100 flex justify-end">
            <button
              type="submit"
              disabled={loading || uploading}
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-8 rounded-xl transition-all flex items-center gap-2 shadow-lg shadow-blue-200 disabled:opacity-50"
            >
              {loading ? (
                <>
                  <i className="fa-solid fa-spinner fa-spin"></i> Kaydediliyor...
                </>
              ) : (
                <>
                  <i className="fa-solid fa-save"></i> Yazıyı Yayınla
                </>
              )}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}