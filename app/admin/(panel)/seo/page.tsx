"use client";
import { useState, useEffect } from "react";

export default function SeoManager() {
  const [list, setList] = useState<any[]>([]);
  const [form, setForm] = useState({ path: "", title: "", description: "", keywords: "" });
  const [loading, setLoading] = useState(false);

  // Verileri Çek
  useEffect(() => {
    fetch("/api/seo").then((res) => res.json()).then(setList);
  }, []);

  // Kaydetme İşlemi
  const handleSave = async () => {
    if (!form.path) return alert("Lütfen bir sayfa yolu (örn: /iletisim) girin.");
    setLoading(true);
    
    await fetch("/api/seo", {
      method: "POST",
      body: JSON.stringify(form),
    });

    const res = await fetch("/api/seo");
    setList(await res.json());
    setForm({ path: "", title: "", description: "", keywords: "" });
    setLoading(false);
    alert("✅ SEO ayarı başarıyla kaydedildi!");
  };

  // Silme İşlemi
  const handleDelete = async (id: string) => {
    if (!confirm("Bu SEO ayarını silmek istediğinize emin misiniz?")) return;

    setLoading(true);
    await fetch("/api/seo", {
      method: "DELETE",
      body: JSON.stringify({ id }),
    });

    // Listeyi yenile
    const res = await fetch("/api/seo");
    setList(await res.json());
    setLoading(false);
    alert("🗑️ Kayıt silindi!");
  };

  const handleEdit = (item: any) => {
    setForm(item);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      
      {/* --- BAŞLIK ALANI --- */}
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center text-xl">
            <i className="fa-solid fa-magnifying-glass-chart"></i>
        </div>
        <div>
            <h2 className="text-2xl font-bold text-slate-800">SEO Yönetimi</h2>
            <p className="text-slate-500 text-sm">Google aramalarında nasıl görüneceğinizi buradan ayarlayın.</p>
        </div>
      </div>

      {/* --- 1. KART: EKLEME FORMU --- */}
      <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-full -mr-10 -mt-10 blur-3xl opacity-50"></div>
        
        <h3 className="font-bold text-lg text-slate-800 mb-6 flex items-center gap-2 border-b border-slate-50 pb-4">
            <span className="w-2 h-8 bg-blue-600 rounded-full"></span>
            {form.path ? "Düzenleme Modu" : "Yeni Sayfa Ayarı Ekle"}
        </h3>
        
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">
                <i className="fa-solid fa-link text-slate-400 mr-1"></i> Sayfa Yolu (Path)
            </label>
            <input 
              type="text" 
              placeholder="Örn: / veya /iletisim"
              value={form.path}
              onChange={(e) => setForm({...form, path: e.target.value})}
              className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all font-mono text-sm"
            />
            <p className="text-xs text-slate-400 mt-2 ml-1">Anasayfa için sadece <b>/</b> işareti koyun.</p>
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">
                <i className="fa-solid fa-heading text-slate-400 mr-1"></i> Sayfa Başlığı (Title)
            </label>
            <input 
              type="text" 
              placeholder="Google'da görünecek mavi başlık"
              value={form.title}
              onChange={(e) => setForm({...form, title: e.target.value})}
              className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
            />
          </div>
        </div>

        <div className="mb-6">
          <label className="block text-sm font-bold text-slate-700 mb-2">
            <i className="fa-solid fa-paragraph text-slate-400 mr-1"></i> Açıklama (Description)
          </label>
          <textarea 
            rows={3}
            placeholder="Bu sayfa ne hakkında? Kullanıcılar aramada bu yazıyı okuyacak."
            value={form.description}
            onChange={(e) => setForm({...form, description: e.target.value})}
            className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all resize-none"
          />
        </div>

        <div className="flex justify-end">
            <button 
            onClick={handleSave}
            disabled={loading}
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-xl transition-all shadow-lg shadow-blue-500/30 active:scale-95 flex items-center gap-2"
            >
            {loading ? (
                <>Wait...</>
            ) : (
                <>
                    <i className="fa-solid fa-floppy-disk"></i> Ayarları Kaydet
                </>
            )}
            </button>
        </div>
      </div>

      {/* --- 2. KART: LİSTE --- */}
      <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-6 border-b border-slate-50 bg-slate-50/50">
            <h3 className="font-bold text-slate-700">Mevcut Sayfa Ayarları</h3>
        </div>

        <div className="overflow-x-auto">
            <table className="w-full text-left">
            <thead className="text-slate-500 font-semibold text-xs uppercase tracking-wider bg-slate-50 border-b border-slate-100">
                <tr>
                <th className="p-5">Sayfa Yolu</th>
                <th className="p-5">Başlık & Açıklama</th>
                <th className="p-5 text-right">İşlem</th>
                </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
                {list.map((item) => (
                <tr key={item.id} className="hover:bg-blue-50/50 transition-colors group">
                    <td className="p-5 align-top">
                        <span className="inline-block bg-slate-100 text-slate-600 px-3 py-1 rounded-lg font-mono text-sm font-bold border border-slate-200 group-hover:bg-white group-hover:border-blue-200 group-hover:text-blue-600 transition-colors">
                            {item.path}
                        </span>
                    </td>
                    <td className="p-5 align-top">
                        <div className="font-bold text-slate-800 mb-1">{item.title}</div>
                        <div className="text-sm text-slate-500 line-clamp-1">{item.description}</div>
                    </td>
                    
                    {/* --- BUTONLAR ALANI --- */}
                    <td className="p-5 align-top text-right whitespace-nowrap">
                        {/* Düzenle Butonu */}
                        <button 
                            onClick={() => handleEdit(item)} 
                            className="bg-white border border-slate-200 text-slate-500 hover:border-blue-500 hover:text-blue-600 px-4 py-2 rounded-lg font-medium text-sm transition-all shadow-sm mr-2"
                        >
                            <i className="fa-solid fa-pen-to-square mr-1"></i> Düzenle
                        </button>

                        {/* Silme Butonu (Yeni Eklendi) */}
                        <button 
                            onClick={() => handleDelete(item.id)} 
                            className="bg-white border border-red-200 text-red-500 hover:bg-red-50 hover:border-red-500 px-4 py-2 rounded-lg font-medium text-sm transition-all shadow-sm"
                            title="Sil"
                        >
                            <i className="fa-solid fa-trash-can"></i>
                        </button>
                    </td>
                </tr>
                ))}
                
                {list.length === 0 && (
                <tr>
                    <td colSpan={3} className="p-12 text-center">
                        <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-300 text-2xl">
                            <i className="fa-solid fa-folder-open"></i>
                        </div>
                        <h4 className="text-slate-600 font-bold">Henüz Kayıt Yok</h4>
                        <p className="text-slate-400 text-sm mt-1">Yukarıdaki formdan ilk sayfa ayarını ekleyin.</p>
                    </td>
                </tr>
                )}
            </tbody>
            </table>
        </div>
      </div>
    </div>
  );
}