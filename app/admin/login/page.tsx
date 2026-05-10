"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  
  // State artık email değil username tutuyor
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    // NextAuth'a 'email' yerine 'username' gönderiyoruz
    const result = await signIn("credentials", {
      username: username, 
      password: password,
      redirect: false,
    });

    if (result?.error) {
      setError("Kullanıcı adı veya şifre hatalı!");
      setLoading(false);
    } else {
      router.push("/admin/dashboard");
      router.refresh();
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
      
      <div className="bg-slate-800/50 p-8 rounded-3xl border border-slate-700 shadow-2xl w-full max-w-md backdrop-blur-sm">
        
        {/* LOGO & BAŞLIK */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center text-white text-2xl mx-auto mb-4 shadow-lg shadow-blue-500/30">
            <i className="fa-solid fa-lock"></i>
          </div>
          <h1 className="text-2xl font-bold text-white">Yönetici Paneli</h1>
          <p className="text-slate-400 text-sm mt-1">HesapPro Sistemine Giriş</p>
        </div>

        {/* FORM */}
        <form onSubmit={handleSubmit} className="space-y-6">
          
          {/* Kullanıcı Adı Input */}
          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
              Kullanıcı Adı
            </label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500">
                 <i className="fa-solid fa-user"></i>
              </span>
              <input 
                type="text" 
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full bg-slate-900/50 border border-slate-700 text-white p-4 pl-12 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all placeholder:text-slate-600"
                placeholder="admin"
              />
            </div>
          </div>

          {/* Şifre Input */}
          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
              Şifre
            </label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500">
                 <i className="fa-solid fa-key"></i>
              </span>
              <input 
                type="password" 
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-slate-900/50 border border-slate-700 text-white p-4 pl-12 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all placeholder:text-slate-600"
                placeholder="••••••••"
              />
            </div>
          </div>

          {/* Hata Mesajı */}
          {error && (
            <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-3 rounded-lg text-sm text-center flex items-center justify-center gap-2">
               <i className="fa-solid fa-circle-exclamation"></i> {error}
            </div>
          )}

          {/* Giriş Butonu */}
          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-blue-600/20 active:scale-95 flex items-center justify-center gap-2"
          >
            {loading ? (
                <>Giriş Yapılıyor...</>
            ) : (
                <>Giriş Yap <i className="fa-solid fa-arrow-right-to-bracket"></i></>
            )}
          </button>

        </form>

        <div className="mt-8 text-center border-t border-slate-700 pt-6">
            <p className="text-slate-500 text-xs">Güvenli Yönetim Sistemi &copy; 2026</p>
        </div>

      </div>
    </div>
  );
}