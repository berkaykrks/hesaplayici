"use client";

import React, { useState } from "react";
import { getDynamicSeo } from "@/lib/seo";

export async function generateMetadata() {
  return await getDynamicSeo("/iletisim", {
    title: "İletişim - Hesaplıyo.com",
    description: "Bizimle iletişime geçin. Soru, görüş, öneri ve reklam işbirlikleri için iletişim formunu kullanabilirsiniz.",
    keywords: ["iletişim", "bize ulaşın", "Hesaplıyo iletişim"]
  });
}

export default function Iletisim() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    subject: "",
    email: "",
    message: "",
  });

  // Form Gönderme İşlemi
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); // Sayfa yenilenmesini engelle
    setLoading(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setSuccess(true);
        setFormData({ name: "", subject: "", email: "", message: "" }); // Formu temizle
        // 5 saniye sonra başarı mesajını kaldırıp forma dön
        setTimeout(() => setSuccess(false), 5000);
      } else {
        alert("Mesaj gönderilirken bir hata oluştu.");
      }
    } catch (error) {
      alert("Bir hata oluştu.");
    } finally {
      setLoading(false);
    }
  };

  return (
    // pt-32: Navbar'ın altından başlaması için yukarıdan boşluk
    <div className="min-h-screen bg-slate-50 pt-32 pb-12 px-4 sm:px-6 lg:px-8">
      
      <div className="max-w-6xl mx-auto">
        
        {/* GRID YAPISI: Mobilde tek sütun, Geniş ekranda (lg) iki sütun */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          
          {/* --- SOL TARA (BİLGİLER) --- */}
          <div className="space-y-8 animate-in slide-in-from-left duration-700">
            <div>
              <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight mb-4">
                Bize Ulaşın
              </h1>
              <p className="text-lg text-slate-500 leading-relaxed">
                Öneri, istek veya reklam işbirlikleri için yandaki formu doldurabilir 
                veya e-posta adresimizden bize direkt ulaşabilirsiniz.
              </p>
            </div>

            {/* İletişim Kartları */}
            <div className="space-y-4">
              
              {/* E-Posta Kartı */}
              <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-start gap-4 hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 flex-shrink-0">
                  <i className="fa-solid fa-envelope text-xl"></i>
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">E-Posta</h3>
                  <p className="text-sm text-slate-500 mb-1">Genel sorularınız için:</p>
                  <a href="mailto:info@hesapliyoo.com" className="text-blue-600 font-medium hover:underline">
                    hesapliyoo@gmail.com
                  </a>
                </div>
              </div>

              {/* WhatsApp Kartı */}
              <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-start gap-4 hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center text-green-600 flex-shrink-0">
                  <i className="fa-brands fa-whatsapp text-2xl"></i>
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">WhatsApp Destek</h3>
                  <p className="text-sm text-slate-500 mb-1">Hızlı yanıt için:</p>
                  <span className="text-slate-900 font-medium">
                    +90 534 912 11 60
                  </span>
                </div>
              </div>

            </div>
          </div>

          {/* --- SAĞ TARAF (FORM) --- */}
          <div className="bg-white rounded-3xl p-8 shadow-xl shadow-slate-200/50 border border-slate-100 animate-in slide-in-from-right duration-700 delay-100">
            
            {success ? (
              // BAŞARILI OLUNCA GÖRÜNECEK KISIM (Senin tasarımına uyumlu)
              <div className="h-[400px] flex flex-col items-center justify-center text-center animate-fadeIn">
                <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-3xl mb-6">
                  <i className="fa-solid fa-check"></i>
                </div>
                <h3 className="text-2xl font-bold text-slate-800 mb-2">Mesaj Gönderildi!</h3>
                <p className="text-slate-500">En kısa sürede size dönüş yapacağız.</p>
                <button 
                  onClick={() => setSuccess(false)}
                  className="mt-8 text-blue-600 font-bold hover:underline"
                >
                  Yeni Mesaj Gönder
                </button>
              </div>
            ) : (
              // FORM KISMI
              <form onSubmit={handleSubmit} className="space-y-6">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Ad Soyad */}
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-semibold text-slate-700">Adınız</label>
                    <input 
                      type="text" 
                      id="name"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      placeholder="Ad Soyad"
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                    />
                  </div>

                  {/* Konu */}
                  <div className="space-y-2">
                    <label htmlFor="subject" className="text-sm font-semibold text-slate-700">Konu</label>
                    <input 
                      type="text" 
                      id="subject"
                      value={formData.subject}
                      onChange={(e) => setFormData({...formData, subject: e.target.value})}
                      placeholder="Örn: Reklam"
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                    />
                  </div>
                </div>

                {/* E-Posta */}
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-semibold text-slate-700">E-Posta Adresiniz</label>
                  <input 
                    type="email" 
                    id="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    placeholder="ornek@mail.com"
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                  />
                </div>

                {/* Mesaj */}
                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-semibold text-slate-700">Mesajınız</label>
                  <textarea 
                    id="message"
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    rows={4}
                    placeholder="Mesajınızı buraya yazın..."
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all resize-none"
                  ></textarea>
                </div>

                {/* Buton */}
                <button 
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-lg shadow-blue-600/30 active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <>
                      <i className="fa-solid fa-spinner fa-spin"></i>
                      <span>GÖNDERİLİYOR...</span>
                    </>
                  ) : (
                    <>
                      <span>GÖNDER</span>
                      <i className="fa-solid fa-paper-plane"></i>
                    </>
                  )}
                </button>

              </form>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}