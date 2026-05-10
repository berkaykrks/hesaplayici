"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export default function Footer() {
  const pathname = usePathname();
  
  // Sosyal Medya Linklerini Tutacak State
  const [socials, setSocials] = useState<any>({});

  // 1. Sayfa Yüklendiğinde API'den Ayarları Çek
  useEffect(() => {
    fetch("/api/settings")
      .then((res) => res.json())
      .then((data) => {
        setSocials(data);
      });
  }, []);

  // 2. EĞER ADMİN SAYFASINDAYSAK GİZLE
  if (pathname.startsWith("/admin") || pathname.startsWith("/studio") || pathname.startsWith("/setup")) {
    return null;
  }

  return (
    <footer className="bg-slate-900 text-slate-400 py-16 mt-12 border-t border-slate-800 relative overflow-hidden">
      
      {/* Arka Plan Süslemesi (Hafif Işık) */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-20"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* GRID YAPISI: 3 Sütun */}
        <div className="grid md:grid-cols-3 gap-12">
          
          {/* 1. KOLON - LOGO, HAKKINDA & SOSYAL MEDYA */}
          <div className="col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-6 group w-fit">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white transition-transform group-hover:rotate-12">
                <i className="fa-solid fa-bolt text-sm"></i>
              </div>
              <span className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors">Hesaplıyo</span>
            </Link>
            <p className="text-sm leading-relaxed mb-6 max-w-xs">
              Hayatınızı kolaylaştıran 25+ profesyonel hesaplama aracı tek bir yerde. Finanstan sağlığa, eğitimden günlük yaşama kadar her şey ücretsiz ve reklamsız.
            </p>
            
            {/* Sosyal Medya İkonları (API'den Gelen) */}
            <div className="flex gap-4">
              
              {/* Twitter */}
              {socials?.twitter && (
                <a href={socials.twitter} target="_blank" rel="nofollow noreferrer" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-[#1DA1F2] hover:text-white hover:-translate-y-1 transition-all duration-300">
                  <i className="fa-brands fa-twitter"></i>
                </a>
              )}

              {/* Instagram */}
              {socials?.instagram && (
                <a href={socials.instagram} target="_blank" rel="nofollow noreferrer" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-pink-600 hover:text-white hover:-translate-y-1 transition-all duration-300">
                  <i className="fa-brands fa-instagram"></i>
                </a>
              )}

              {/* LinkedIn */}
              {socials?.linkedin && (
                <a href={socials.linkedin} target="_blank" rel="nofollow noreferrer" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-[#0077B5] hover:text-white hover:-translate-y-1 transition-all duration-300">
                  <i className="fa-brands fa-linkedin-in"></i>
                </a>
              )}

              {/* Email */}
              {socials?.email && (
                <a href={`mailto:${socials.email}`} className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-orange-500 hover:text-white hover:-translate-y-1 transition-all duration-300">
                    <i className="fa-solid fa-envelope"></i>
                </a>
              )}
            </div>
          </div>
          
          {/* 2. KOLON - KURUMSAL MENÜ */}
          <div className="md:pl-10">
            <h4 className="text-white font-bold mb-6 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span> Kurumsal
            </h4>
            <ul className="space-y-3 text-sm">
              <li><Link href="/" className="hover:text-blue-400 hover:pl-2 transition-all duration-300">Ana Sayfa</Link></li>
              <li><Link href="/tum-araclar" className="hover:text-blue-400 hover:pl-2 transition-all duration-300">Tüm Araçlar</Link></li>
              <li><Link href="/hakkimizda" className="hover:text-blue-400 hover:pl-2 transition-all duration-300">Hakkımızda</Link></li>
              <li><Link href="/blog" className="hover:text-blue-400 hover:pl-2 transition-all duration-300">Blog & Rehber</Link></li>
              <li><Link href="/iletisim" className="hover:text-blue-400 hover:pl-2 transition-all duration-300">İletişim</Link></li>
            </ul>
          </div>

          {/* 3. KOLON - POPÜLER ARAÇLAR */}
          <div>
            <h4 className="text-white font-bold mb-6 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> Popüler Araçlar
            </h4>
            <ul className="space-y-3 text-sm">
              <li><Link href="/altin-fiyatlari" className="hover:text-emerald-400 hover:pl-2 transition-all duration-300">Altın Fiyatları</Link></li>
              <li><Link href="/kredi-hesaplama" className="hover:text-emerald-400 hover:pl-2 transition-all duration-300">Kredi Hesaplama</Link></li>
              <li><Link href="/maas-hesaplama" className="hover:text-emerald-400 hover:pl-2 transition-all duration-300">Maaş Hesaplama</Link></li>
              <li><Link href="/ideal-kilo" className="hover:text-emerald-400 hover:pl-2 transition-all duration-300">İdeal Kilo (VKI)</Link></li>
              <li><Link href="/yks-puan-hesaplama" className="hover:text-emerald-400 hover:pl-2 transition-all duration-300">YKS Puan Hesaplama</Link></li>
              <li><Link href="/gebelik-hesaplama" className="hover:text-emerald-400 hover:pl-2 transition-all duration-300">Gebelik Hesaplama</Link></li>
            </ul>
          </div>

        </div>
        
        {/* ALT ÇİZGİ */}
        <div className="border-t border-slate-800 mt-12 pt-8 text-center text-xs text-slate-600 flex flex-col md:flex-row justify-between items-center gap-4">
            <span>&copy; 2026 Hesaplıyo. Tüm hakları saklıdır.</span>
            
            {/* RB Software Link Kısmı (GÜNCELLENDİ) */}
            <span className="flex items-center gap-1">
                Made with <i className="fa-solid fa-heart text-red-500 animate-pulse"></i> by 
                <a 
                    href="https://rbsoftware.vercel.app" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="text-slate-400 hover:text-white font-bold cursor-pointer transition-colors border-b border-transparent hover:border-white pb-0.5"
                >
                    RB Software
                </a>
            </span>
        </div>
      </div>
    </footer>
  );
}