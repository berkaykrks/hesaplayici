"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function DeletePostButton({ id }: { id: string }) {
  const router = useRouter();
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    // 1. Emin misin diye sor
    if (!window.confirm("Bu yazıyı kalıcı olarak silmek istediğine emin misin?")) return;

    setIsDeleting(true);

    try {
      // 2. API'ye silme isteği at
      const res = await fetch(`/api/blog/${id}`, {
        method: "DELETE",
      });

      if (res.ok) {
        // 3. Sayfayı yenile
        router.refresh();
      } else {
        alert("Silinirken hata oluştu.");
      }
    } catch (error) {
      alert("Bir hata oluştu.");
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <button 
      onClick={handleDelete} 
      disabled={isDeleting}
      className="text-slate-400 hover:text-red-600 transition-colors disabled:opacity-50"
      title="Sil"
    >
      {isDeleting ? (
        <i className="fa-solid fa-spinner fa-spin text-lg"></i>
      ) : (
        <i className="fa-solid fa-trash-can text-lg"></i>
      )}
    </button>
  );
}