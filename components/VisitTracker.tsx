"use client";

import { useEffect, useRef } from "react";

export default function VisitTracker() {
  const hasRun = useRef(false);

  useEffect(() => {
    // StrictMode kontrolü (Geliştirme ortamında çift saymayı önler)
    if (hasRun.current) return;
    hasRun.current = true;

    console.log("📡 VisitTracker: Sayaç tetiklendi, istek gönderiliyor...");

    fetch("/api/sayac", { method: "POST" })
      .then((res) => {
        if (res.ok) console.log("✅ VisitTracker: Ziyaret kaydedildi!");
        else console.error("❌ VisitTracker: Hata oluştu", res.status);
      })
      .catch((err) => console.error("❌ VisitTracker: Bağlantı hatası", err));
  }, []);

  return null;
}