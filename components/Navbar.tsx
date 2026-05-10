"use client";

import Link from "next/link";
import { useState, useRef, useEffect, FormEvent } from "react";
import { useRouter, usePathname } from "next/navigation"; // usePathname EKLENDİ

// --- ARAÇ VERİTABANI ---
const ARAC_LISTESI = [
  { title: "Kredi Hesaplama", link: "/kredi-hesaplama", icon: "fa-credit-card" },
  { title: "Mevduat Faizi", link: "/mevduat-faizi", icon: "fa-vault" },
  { title: "Maaş Hesaplama", link: "/maas-hesaplama", icon: "fa-money-bill-wave" },
  { title: "KDV Hesaplama", link: "/kdv-hesaplama", icon: "fa-percent" },
  { title: "Döviz Kurları", link: "/doviz-cevirici", icon: "fa-money-bill-transfer" },
  { title: "Altın Fiyatları", link: "/altin-fiyatlari", icon: "fa-medal" },
  { title: "MTV Hesaplama", link: "/mtv-hesaplama", icon: "fa-car" },
  { title: "Gecikme Zammı", link: "/gecikme-zammi", icon: "fa-clock" },
  { title: "IBAN Doğrulama", link: "/iban-dogrulama", icon: "fa-building-columns" },
  { title: "Enflasyon Hesabı", link: "/enflasyon-hesaplama", icon: "fa-arrow-trend-up" },
  { title: "Gelir Vergisi", link: "/gelir-vergisi", icon: "fa-file-invoice" },
  { title: "İndirim Hesaplama", link: "/indirim-hesaplama", icon: "fa-tags" },
  { title: "Sigara Maliyeti", link: "/sigara-maliyeti", icon: "fa-smoking" },
  { title: "Zekat Hesaplama", link: "/zekat-hesaplama", icon: "fa-hand-holding-heart" },
  { title: "İdeal Kilo (VKI)", link: "/ideal-kilo", icon: "fa-weight-scale" },
  { title: "Gebelik Hesaplama", link: "/gebelik-hesaplama", icon: "fa-baby" },
  { title: "Kalori İhtiyacı", link: "/kalori-hesaplama", icon: "fa-burger" },
  { title: "Su İhtiyacı", link: "/su-ihtiyaci", icon: "fa-bottle-water" },
  { title: "Yumurtlama Dönemi", link: "/yumurtlama-donemi", icon: "fa-calendar-check" },
  { title: "Not Ortalaması", link: "/not-hesaplama", icon: "fa-calculator" },
  { title: "Takdir Teşekkür", link: "/takdir-tesekkur-hesaplama", icon: "fa-award" },
  { title: "YKS Puanı", link: "/yks-puan-hesaplama", icon: "fa-university" },
  { title: "LGS Puanı", link: "/lgs-puan-hesaplama", icon: "fa-school" },
  { title: "Kelime Sayacı", link: "/kelime-sayaci", icon: "fa-pen-nib" },
  { title: "Yaş Hesaplama", link: "/yas-hesaplama", icon: "fa-cake-candles" },
  { title: "Kaç Gün Kaldı?", link: "/kac-gun-kaldi", icon: "fa-hourglass-start" },
  { title: "Şafak Sayar", link: "/safak-sayar", icon: "fa-person-military-rifle" },
  { title: "Burç Hesaplama", link: "/burc-hesaplama", icon: "fa-star" },
];

export default function Navbar() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchText, setSearchText] = useState("");
  
  const inputRef = useRef<HTMLInputElement>(null);
  const searchContainerRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const pathname = usePathname(); // EKLENDİ: Mevcut sayfa yolunu al

  // 🔥 ÖNEMLİ: Eğer admin panelindeysek Navbar'ı GİZLE
  if (pathname.startsWith("/admin") || pathname.startsWith("/studio")) {
    return null;
  }

  // Arama açılınca inputa odaklan
  useEffect(() => {
    if (isSearchOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isSearchOpen]);

  // Dışarı tıklama ve ESC tuşu kontrolü
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(event.target as Node)) {
        setIsSearchOpen(false);
      }
    };

    const handleEscKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsSearchOpen(false);
        setIsMobileMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscKey);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscKey);
    };
  }, []);

  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  // --- FİLTRELEME ---
  const filteredTools = searchText.trim()
    ? ARAC_LISTESI.filter((arac) =>
        arac.title.toLowerCase().includes(searchText.toLowerCase())
      )
    : [];

  const handleSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (searchText.trim()) {
      router.push(`/tum-araclar?q=${encodeURIComponent(searchText)}`);
      setIsSearchOpen(false);
      setIsMobileMenuOpen(false);
      setSearchText("");
    }
  };

  const handleResultClick = () => {
    setIsSearchOpen(false);
    setIsMobileMenuOpen(false);
    setSearchText("");
  };

  // --- CSS CLASS YÖNETİMİ ---
  const inputContainerClass =
    filteredTools.length > 0
      ? "rounded-t-2xl rounded-b-none border-blue-500 ring-2 ring-blue-100"
      : "rounded-2xl border-blue-100 shadow-xl";

  return (
    <header className="fixed top-0 w-full z-50 bg-white/90 backdrop-blur-lg border-b border-white/20 shadow-sm transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex justify-between items-center h-20">
          
          {/* LOGO */}
          <Link
            href="/"
            className="flex items-center gap-2 group relative z-30 flex-shrink-0"
            onClick={closeMobileMenu}
          >
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-500/20 group-hover:rotate-6 transition-all duration-300">
              <i className="fa-solid fa-bolt text-lg"></i>
            </div>
            <span className="text-2xl font-bold text-slate-900 tracking-tight">
              hesaplıyo<span className="text-blue-600">.com</span>
            </span>
          </Link>

          {/* MASAÜSTÜ ORTA KISIM */}
          <div className="hidden lg:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-lg justify-center z-20">
            
            {/* Nav Linkleri */}
            <nav
              className={`flex items-center gap-1 bg-slate-100/80 p-1.5 rounded-full border border-slate-200/50 backdrop-blur-md transition-all duration-300 ease-out
              ${isSearchOpen ? "opacity-0 scale-90 pointer-events-none" : "opacity-100 scale-100"}`}
            >
              <Link href="/" className="px-4 py-2 text-sm font-bold text-slate-600 rounded-full hover:bg-white hover:text-blue-600 hover:shadow-sm transition-all">
                Ana Sayfa
              </Link>
              <Link href="/tum-araclar" className="px-4 py-2 text-sm font-bold text-slate-600 rounded-full hover:bg-white hover:text-blue-600 hover:shadow-sm transition-all">
                Araçlar
              </Link>
              <Link href="/hakkimizda" className="px-4 py-2 text-sm font-bold text-slate-600 rounded-full hover:bg-white hover:text-blue-600 hover:shadow-sm transition-all">
                Hakkımızda
              </Link>
              <Link href="/iletisim" className="px-4 py-2 text-sm font-bold text-slate-600 rounded-full hover:bg-white hover:text-blue-600 hover:shadow-sm transition-all">
                İletişim
              </Link>
            </nav>

            {/* MASAÜSTÜ ARAMA */}
            <div
              ref={searchContainerRef}
              className={`absolute w-full transition-all duration-300 ease-out flex flex-col justify-center
              ${isSearchOpen ? "opacity-100 scale-100 visible" : "opacity-0 scale-95 invisible"}`}
            >
              <form onSubmit={handleSearchSubmit} className="relative w-full z-50">
                <div className={`relative bg-white border transition-all duration-200 ${inputContainerClass}`}>
                  <input
                    ref={inputRef}
                    type="text"
                    placeholder="Araç ara (Örn: Altın, KDV)..."
                    className="w-full h-12 pl-12 pr-12 bg-transparent text-slate-800 focus:outline-none placeholder:text-slate-400"
                    value={searchText}
                    onChange={(e) => setSearchText(e.target.value)}
                  />
                  {/* Arama İkonu */}
                  <button type="submit" className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-500 hover:text-blue-700">
                    <i className="fa-solid fa-magnifying-glass"></i>
                  </button>
                  {/* Kapat Butonu */}
                  <button
                    type="button"
                    onClick={() => {
                      setIsSearchOpen(false);
                      setSearchText("");
                    }}
                    className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center rounded-full text-slate-400 hover:bg-slate-100 hover:text-red-500"
                  >
                    <i className="fa-solid fa-xmark"></i>
                  </button>
                </div>

                {/* MASAÜSTÜ DROPDOWN */}
                {filteredTools.length > 0 && (
                  <div className="absolute top-full left-0 w-full bg-white border border-t-0 border-blue-500 rounded-b-2xl shadow-2xl overflow-hidden z-40 ring-2 ring-blue-100 ring-t-0">
                    <div className="max-h-[300px] overflow-y-auto py-2 custom-scrollbar">
                      {filteredTools.map((arac, index) => (
                        <Link
                          key={index}
                          href={arac.link}
                          onClick={handleResultClick}
                          className="flex items-center gap-4 px-5 py-3.5 hover:bg-blue-50 transition-colors cursor-pointer group border-b border-slate-50 last:border-0"
                        >
                          <div className="w-9 h-9 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center text-sm group-hover:bg-blue-600 group-hover:text-white transition-all duration-300 shadow-sm">
                            <i className={`fa-solid ${arac.icon}`}></i>
                          </div>
                          <div>
                            <span className="block text-sm font-bold text-slate-700 group-hover:text-blue-700">
                              {arac.title}
                            </span>
                          </div>
                          <i className="fa-solid fa-chevron-right ml-auto text-xs text-slate-300 group-hover:text-blue-400 transition-colors"></i>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </form>
            </div>
          </div>

          {/* SAĞ BUTONLAR */}
          <div className="hidden lg:flex items-center gap-3 z-30">
            <button
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 
              ${isSearchOpen ? "bg-blue-50 text-blue-600 rotate-90" : "bg-transparent text-slate-500 hover:bg-slate-50 hover:text-blue-600"}`}
            >
              <i className={`fa-solid ${isSearchOpen ? "fa-minus" : "fa-magnifying-glass"} text-lg`}></i>
            </button>
            <Link
              href="/blog"
              className="bg-slate-900 text-white px-5 py-2 rounded-xl text-sm font-bold hover:bg-blue-600 transition-colors"
            >
              Blog
            </Link>
          </div>

          {/* MOBİL BUTON */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden relative z-30 w-10 h-10 flex items-center justify-center text-slate-700 bg-slate-100 rounded-lg hover:bg-blue-50 hover:text-blue-600 transition-colors"
          >
            {isMobileMenuOpen ? (
              <i className="fa-solid fa-xmark text-xl"></i>
            ) : (
              <i className="fa-solid fa-bars text-xl"></i>
            )}
          </button>
        </div>
      </div>

      {/* MOBİL MENÜ ARKA PLAN KARARTMA */}
      {isMobileMenuOpen && (
        <div 
          className="lg:hidden fixed inset-0 bg-slate-900/20 backdrop-blur-sm z-10"
          onClick={closeMobileMenu}
        />
      )}

      {/* MOBİL MENÜ */}
      <div
        className={`lg:hidden absolute top-0 left-0 w-full bg-white border-b border-slate-200 shadow-xl transition-all duration-300 ease-in-out z-20 overflow-hidden ${
          isMobileMenuOpen
            ? "max-h-[80vh] opacity-100 pt-24 pb-6 overflow-y-auto"
            : "max-h-0 opacity-0 py-0 pointer-events-none"
        }`}
      >
        <div className="px-4 space-y-4">
          
          {/* MOBİL ARAMA + SONUÇLAR */}
          <div className="relative">
            <form onSubmit={handleSearchSubmit}>
              <input
                type="text"
                placeholder="Mobil'de ara..."
                className={`w-full h-12 pl-12 bg-slate-50 border border-slate-200 text-slate-800 focus:outline-none focus:border-blue-500 transition-colors ${
                  filteredTools.length > 0
                    ? "rounded-t-xl rounded-b-none border-b-0"
                    : "rounded-xl"
                }`}
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
              />
              <button
                type="submit"
                className="absolute left-0 top-0 h-12 w-12 flex items-center justify-center text-slate-400 hover:text-blue-500"
              >
                <i className="fa-solid fa-magnifying-glass"></i>
              </button>
            </form>

            {/* MOBİL DROPDOWN */}
            {filteredTools.length > 0 && (
              <div className="w-full bg-white border border-slate-200 border-t-0 rounded-b-xl shadow-lg z-50 max-h-60 overflow-y-auto">
                {filteredTools.map((arac, index) => (
                  <Link
                    key={index}
                    href={arac.link}
                    onClick={handleResultClick}
                    className="flex items-center gap-3 px-4 py-3 hover:bg-slate-50 transition-colors border-b border-slate-50 last:border-0"
                  >
                    <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center text-sm">
                      <i className={`fa-solid ${arac.icon}`}></i>
                    </div>
                    <span className="text-sm font-bold text-slate-700">
                      {arac.title}
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <hr className="border-slate-100" />

          {/* Linkler */}
          <div className="flex flex-col space-y-2">
            <Link
              href="/"
              onClick={closeMobileMenu}
              className="p-3 rounded-lg text-slate-600 font-bold hover:bg-blue-50 hover:text-blue-600 flex items-center gap-3"
            >
              <i className="fa-solid fa-home w-6 text-center"></i> Ana Sayfa
            </Link>
            <Link
              href="/tum-araclar"
              onClick={closeMobileMenu}
              className="p-3 rounded-lg text-slate-600 font-bold hover:bg-blue-50 hover:text-blue-600 flex items-center gap-3"
            >
              <i className="fa-solid fa-calculator w-6 text-center"></i> Tüm Araçlar
            </Link>
            <Link
              href="/hakkimizda"
              onClick={closeMobileMenu}
              className="p-3 rounded-lg text-slate-600 font-bold hover:bg-blue-50 hover:text-blue-600 flex items-center gap-3"
            >
              <i className="fa-solid fa-circle-info w-6 text-center"></i> Hakkımızda
            </Link>
            <Link
              href="/iletisim"
              onClick={closeMobileMenu}
              className="p-3 rounded-lg text-slate-600 font-bold hover:bg-blue-50 hover:text-blue-600 flex items-center gap-3"
            >
              <i className="fa-solid fa-envelope w-6 text-center"></i> İletişim
            </Link>
          </div>

          <div className="pt-2">
            <Link
              href="/blog"
              onClick={closeMobileMenu}
              className="block w-full text-center bg-slate-900 text-white py-3 rounded-xl font-bold"
            >
              Blog'a Git
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}