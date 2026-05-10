"use client";

import { useEffect, useRef } from "react";

interface Props {
  slug: string; // Hangi aracın sayıldığını bilmemiz lazım
}

export default function ToolViewTracker({ slug }: Props) {
  const hasRun = useRef(false);

  useEffect(() => {
    // Çift saymayı önlemek için kontrol (React Strict Mode için)
    if (hasRun.current) return;
    hasRun.current = true;

    // API'ye isteği gönder
    fetch("/api/tools/view", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ slug }),
    })
      .then((res) => {
        if (res.ok) console.log(`✅ ${slug} için görüntülenme artırıldı!`);
      })
      .catch((err) => console.error("❌ Sayaç hatası:", err));
  }, [slug]);

  return null; // Bu bileşen ekranda görünmez, gizli çalışır
}