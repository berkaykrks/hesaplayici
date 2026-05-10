"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function SettingsPage() {
  const router = useRouter();
  
  // --- GENEL AYARLAR STATE (Google + Sosyal Medya) ---
  const [settings, setSettings] = useState({
    googleSiteVerification: "",
    adsenseId: "",
    twitter: "",
    instagram: "",
    linkedin: "",
    email: "",
    phone: ""
  });
  const [settingsLoading, setSettingsLoading] = useState(false);

  // --- ŞİFRE İÇİN STATE ---
  const [passwordLoading, setPasswordLoading] = useState(false);
  const [formData, setFormData] = useState({
    oldPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  // Sayfa açılınca mevcut ayarları çek
  useEffect(() => {
    fetch("/api/settings")
      .then((res) => res.json())
      .then((data) => {
        if (data.id) {
            // Gelen verileri state'e doldur
            setSettings({
                googleSiteVerification: data.googleSiteVerification || "",
                adsenseId: data.adsenseId || "",
                twitter: data.twitter || "",
                instagram: data.instagram || "",
                linkedin: data.linkedin || "",
                email: data.email || "",
                phone: data.phone || ""
            });
        }
      });
  }, []);

  // --- GENEL AYARLARI KAYDETME ---
  const handleSaveSettings = async () => {
    setSettingsLoading(true);
    try {
      const res = await fetch("/api/settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings), // Tüm settings state'ini gönderiyoruz
      });

      if (res.ok) {
        alert("✅ Site ayarları başarıyla kaydedildi!");
      } else {
        alert("Hata oluştu.");
      }
    } catch (error) {
      alert("Bir hata oluştu.");
    } finally {
      setSettingsLoading(false);
    }
  };

  // --- ŞİFRE DEĞİŞTİRME ---
  const handlePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordLoading(true);

    if (formData.newPassword !== formData.confirmPassword) {
      alert("Yeni şifreler birbiriyle uyuşmuyor!");
      setPasswordLoading(false);
      return;
    }

    if (formData.newPassword.length < 4) {
      alert("Yeni şifre en az 4 karakter olmalı.");
      setPasswordLoading(false);
      return;
    }

    try {
      const res = await fetch("/api/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          oldPassword: formData.oldPassword,
          newPassword: formData.newPassword,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        alert("🎉 Şifreniz başarıyla değişti! Lütfen tekrar giriş yapın.");
        router.push("/admin/login");
      } else {
        alert(data.error || "Hata oluştu.");
      }
    } catch (error) {
      alert("Bir hata oluştu.");
    } finally {
      setPasswordLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-20">
      
      {/* BAŞLIK ALANI */}
      <div>
        <h2 className="text-2xl font-bold text-slate-800">Site Ayarları</h2>
        <p className="text-slate-500">SEO, sosyal medya ve hesap ayarlarını yönet.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
          
          {/* --------------------------------------------------------- */}
          {/* SOL KOLON: SEO & GOOGLE AYARLARI                        */}
          {/* --------------------------------------------------------- */}
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 h-fit">
            <h3 className="font-bold text-lg text-slate-800 mb-6 pb-4 border-b border-slate-50 flex items-center gap-2">
              <i className="fa-brands fa-google text-blue-500"></i> Google Entegrasyonları
            </h3>

            <div className="space-y-6">
              {/* Search Console */}
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">
                  Google Search Console Kodu
                </label>
                <input
                  type="text"
                  value={settings.googleSiteVerification}
                  onChange={(e) => setSettings({...settings, googleSiteVerification: e.target.value})}
                  placeholder="Örn: UqD_wJ..."
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono text-sm"
                />
              </div>

              {/* AdSense */}
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">
                  AdSense Yayıncı Kimliği
                </label>
                <input
                  type="text"
                  value={settings.adsenseId}
                  onChange={(e) => setSettings({...settings, adsenseId: e.target.value})}
                  placeholder="Örn: ca-pub-xxxxxxxx"
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono text-sm"
                />
              </div>
            </div>
          </div>

          {/* --------------------------------------------------------- */}
          {/* SAĞ KOLON: SOSYAL MEDYA AYARLARI (YENİ)                 */}
          {/* --------------------------------------------------------- */}
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 h-fit">
            <h3 className="font-bold text-lg text-slate-800 mb-6 pb-4 border-b border-slate-50 flex items-center gap-2">
              <i className="fa-solid fa-share-nodes text-purple-500"></i> Sosyal Medya & İletişim
            </h3>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">
                    <i className="fa-brands fa-twitter text-slate-400 w-5 mr-1"></i> Twitter (X)
                </label>
                <input
                  type="text"
                  value={settings.twitter}
                  onChange={(e) => setSettings({...settings, twitter: e.target.value})}
                  placeholder="https://twitter.com/..."
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">
                    <i className="fa-brands fa-instagram text-slate-400 w-5 mr-1"></i> Instagram
                </label>
                <input
                  type="text"
                  value={settings.instagram}
                  onChange={(e) => setSettings({...settings, instagram: e.target.value})}
                  placeholder="https://instagram.com/..."
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">
                    <i className="fa-brands fa-linkedin text-slate-400 w-5 mr-1"></i> LinkedIn
                </label>
                <input
                  type="text"
                  value={settings.linkedin}
                  onChange={(e) => setSettings({...settings, linkedin: e.target.value})}
                  placeholder="https://linkedin.com/..."
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">
                    <i className="fa-solid fa-envelope text-slate-400 w-5 mr-1"></i> E-posta
                </label>
                <input
                  type="text"
                  value={settings.email}
                  onChange={(e) => setSettings({...settings, email: e.target.value})}
                  placeholder="iletisim@site.com"
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          </div>

      </div>

      {/* KAYDET BUTONU (YAPIŞKAN ALT BAR) */}
      <div className="flex justify-end sticky bottom-6 z-10">
        <button
            onClick={handleSaveSettings}
            disabled={settingsLoading}
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-12 rounded-xl shadow-xl shadow-blue-500/30 transition-all active:scale-95 flex items-center gap-2"
        >
            {settingsLoading ? (
            <>
                <i className="fa-solid fa-spinner fa-spin"></i> Kaydediliyor...
            </>
            ) : (
            <>
                <i className="fa-solid fa-floppy-disk"></i> Tüm Ayarları Kaydet
            </>
            )}
        </button>
      </div>

      {/* --------------------------------------------------------- */}
      {/* ALT KART: ŞİFRE DEĞİŞTİRME (MEVCUT KODUN)               */}
      {/* --------------------------------------------------------- */}
      <div className="bg-slate-50 p-8 rounded-3xl border border-slate-200 mt-12 opacity-80 hover:opacity-100 transition-opacity">
        <h3 className="font-bold text-lg text-slate-800 mb-6 pb-4 border-b border-slate-200 flex items-center gap-2">
          <i className="fa-solid fa-lock text-slate-500"></i> Güvenlik & Şifre
        </h3>

        <form onSubmit={handlePasswordSubmit} className="space-y-6 max-w-2xl">
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">Mevcut Şifre</label>
            <input
              type="password"
              required
              value={formData.oldPassword}
              onChange={(e) => setFormData({ ...formData, oldPassword: e.target.value })}
              className="w-full p-3 bg-white border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-slate-500"
              placeholder="••••"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Yeni Şifre</label>
              <input
                type="password"
                required
                value={formData.newPassword}
                onChange={(e) => setFormData({ ...formData, newPassword: e.target.value })}
                className="w-full p-3 bg-white border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-slate-500"
                placeholder="Yeni şifreniz"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Yeni Şifre (Tekrar)</label>
              <input
                type="password"
                required
                value={formData.confirmPassword}
                onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                className="w-full p-3 bg-white border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-slate-500"
                placeholder="Tekrar girin"
              />
            </div>
          </div>

          <div className="pt-4">
            <button
              type="submit"
              disabled={passwordLoading}
              className="bg-slate-800 hover:bg-slate-900 text-white font-bold py-3 px-8 rounded-xl transition-all shadow-lg disabled:opacity-50 flex items-center gap-2"
            >
              {passwordLoading ? (
                "Güncelleniyor..."
              ) : (
                <>
                  <i className="fa-solid fa-key"></i> Şifreyi Güncelle
                </>
              )}
            </button>
          </div>
        </form>
      </div>

    </div>
  );
}