"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function ToolToggle({ id, initialState }: { id: string, initialState: boolean }) {
  const [isActive, setIsActive] = useState(initialState);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleToggle = async () => {
    setLoading(true);
    const newState = !isActive;
    setIsActive(newState); // Hızlı tepki için hemen değiştir

    try {
      await fetch(`/api/tools/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isActive: newState }),
      });
      router.refresh(); // Arka planda veriyi güncelle
    } catch (error) {
      setIsActive(!newState); // Hata olursa geri al
      alert("Hata oluştu");
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleToggle}
      disabled={loading}
      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${
        isActive ? "bg-green-500" : "bg-slate-300"
      }`}
    >
      <span
        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
          isActive ? "translate-x-6" : "translate-x-1"
        }`}
      />
    </button>
  );
}