"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";

export default function PanelLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  // Menü linkleri
  const menuItems = [
    { name: "Genel Bakış", href: "/admin/dashboard", icon: "fa-chart-pie" },
    { name: "Blog Yazıları", href: "/admin/blog", icon: "fa-pen-nib" },
    { name: "Gelen Mesajlar", href: "/admin/messages", icon: "fa-envelope" },
    { name: "Hesaplama Araçları", href: "/admin/tools", icon: "fa-calculator" },
    { name: "Site Ayarları", href: "/admin/settings", icon: "fa-gear" },
    { name: "SEO Yönetimi", href: "/admin/seo", icon: "fa-magnifying-glass-chart" },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* 🟢 SOL MENÜ (SIDEBAR) */}
      <aside className="w-64 bg-slate-900 text-white flex flex-col fixed h-full shadow-2xl z-50">
        
        {/* Logo Alanı */}
        <div className="h-20 flex items-center justify-center border-b border-slate-800">
          <h1 className="text-2xl font-bold tracking-wider">
            Hesap<span className="text-blue-500">Pro</span>
          </h1>
        </div>

        {/* Menü Linkleri */}
        <nav className="flex-1 py-6 px-4 space-y-2">
          {menuItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link 
                key={item.href} 
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                  isActive 
                    ? "bg-blue-600 text-white shadow-lg shadow-blue-900/50" 
                    : "text-slate-400 hover:bg-slate-800 hover:text-white"
                }`}
              >
                <i className={`fa-solid ${item.icon} w-6 text-center`}></i>
                <span className="font-medium">{item.name}</span>
              </Link>
            );
          })}
        </nav>

        {/* Çıkış Yap Butonu */}
        <div className="p-4 border-t border-slate-800">
          <button 
            onClick={() => signOut({ callbackUrl: "/admin/login" })}
            className="flex items-center gap-3 w-full px-4 py-3 text-red-400 hover:bg-red-500/10 rounded-xl transition-colors"
          >
            <i className="fa-solid fa-arrow-right-from-bracket w-6"></i>
            <span>Çıkış Yap</span>
          </button>
        </div>
      </aside>

      {/* 🔵 SAĞ TARAF (İÇERİK ALANI) */}
      <main className="flex-1 ml-64 p-8">
        {children}
      </main>
    </div>
  );
}