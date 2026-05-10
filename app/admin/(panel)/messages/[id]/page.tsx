"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function MessageDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter();
  const [message, setMessage] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [id, setId] = useState<string>("");

  // Params Promise çözümleme (Next.js 15)
  useEffect(() => {
    async function resolveParams() {
      const resolved = await params;
      setId(resolved.id);
    }
    resolveParams();
  }, [params]);

  // Mesajı Getir
  useEffect(() => {
    if (!id) return;

    const fetchMessage = async () => {
      try {
        const res = await fetch(`/api/contact/${id}`);
        if (!res.ok) throw new Error("Mesaj bulunamadı");
        const data = await res.json();
        setMessage(data);
      } catch (error) {
        alert("Hata oluştu.");
        router.push("/admin/messages");
      } finally {
        setLoading(false);
      }
    };

    fetchMessage();
  }, [id, router]);

  // Silme İşlemi
  const handleDelete = async () => {
    if (!window.confirm("Bu mesajı silmek istediğine emin misin?")) return;

    try {
      const res = await fetch(`/api/contact/${id}`, { method: "DELETE" });
      if (res.ok) {
        router.push("/admin/messages");
        router.refresh();
      }
    } catch (error) {
      alert("Silinemedi.");
    }
  };

  if (loading) return <div className="p-10 text-center">Yükleniyor...</div>;
  if (!message) return null;

  return (
    <div className="max-w-3xl mx-auto">
      {/* Üst Bar */}
      <div className="flex items-center justify-between mb-6">
        <Link href="/admin/messages" className="text-slate-500 hover:text-slate-800 flex items-center gap-2">
          <i className="fa-solid fa-arrow-left"></i> Gelen Kutusuna Dön
        </Link>
        <button 
          onClick={handleDelete}
          className="text-red-500 hover:text-red-700 bg-red-50 hover:bg-red-100 px-4 py-2 rounded-lg transition-colors flex items-center gap-2"
        >
          <i className="fa-solid fa-trash-can"></i> Mesajı Sil
        </button>
      </div>

      {/* Mesaj Kartı */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        {/* Başlık Alanı */}
        <div className="bg-slate-50 p-6 border-b border-slate-100">
          <h1 className="text-xl font-bold text-slate-800 mb-2">{message.subject}</h1>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-sm">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold text-lg">
                {message.name.charAt(0).toUpperCase()}
              </div>
              <div>
                <p className="font-bold text-slate-700">{message.name}</p>
                <p className="text-slate-500">{message.email}</p>
              </div>
            </div>
            <div className="text-slate-400">
              {new Date(message.createdAt).toLocaleString("tr-TR")}
            </div>
          </div>
        </div>

        {/* Mesaj İçeriği */}
        <div className="p-8">
          <p className="text-slate-700 leading-relaxed whitespace-pre-line">
            {message.message}
          </p>
        </div>
      </div>
    </div>
  );
}