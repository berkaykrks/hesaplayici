import Link from "next/link";
import { prisma } from "@/lib/prisma";
import TrafficChart from "@/components/admin/TrafficChart";

// İstatistik Kartı
function StatCard({ title, value, icon, color }: any) {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center justify-between hover:-translate-y-1 transition-transform duration-300">
      <div>
        <p className="text-slate-500 text-sm font-medium mb-1">{title}</p>
        <h3 className="text-3xl font-bold text-slate-800">{value}</h3>
      </div>
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl ${color}`}>
        <i className={`fa-solid ${icon}`}></i>
      </div>
    </div>
  );
}

export default async function DashboardPage() {
  // --- VERİTABANI SORGULARI ---
  const totalPosts = await prisma.post.count();
  const totalMessages = await prisma.contact.count();
  const activeTools = await prisma.tool.count({ where: { isActive: true } });
  const unreadMessages = await prisma.contact.count({ where: { isRead: false } });
  const latestMessages = await prisma.contact.findMany({ take: 5, orderBy: { createdAt: "desc" } });

  // --- GRAFİK VERİSİ HESAPLAMA (SON 7 GÜN) ---
  const sevenDaysAgo = new Date();
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

  // Son 7 günde gelen tüm ziyaretleri çek
  const visits = await prisma.visit.findMany({
    where: {
      createdAt: {
        gte: sevenDaysAgo,
      },
    },
  });

  // Günlere göre grupla (Örn: "Pzt": 5, "Sal": 10)
  const daysMap = new Map();
  // Son 7 günün isimlerini hazırla (Boş günleri 0 göstermek için)
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const dayName = d.toLocaleDateString("tr-TR", { weekday: "short" }); // Pzt, Sal...
    daysMap.set(dayName, 0);
  }

  // Veritabanından gelenleri say
  visits.forEach((visit) => {
    const dayName = visit.createdAt.toLocaleDateString("tr-TR", { weekday: "short" });
    if (daysMap.has(dayName)) {
      daysMap.set(dayName, daysMap.get(dayName) + 1);
    }
  });

  // Grafiğin anlayacağı formata çevir
  const chartData = Array.from(daysMap, ([name, ziyaret]) => ({ name, ziyaret }));
  
  // Toplam haftalık ziyaret
  const weeklyTotal = visits.length;

  return (
    <div className="space-y-8">
      
      <div>
        <h2 className="text-2xl font-bold text-slate-800">Genel Bakış</h2>
        <p className="text-slate-500">Sitenin güncel durum raporu.</p>
      </div>

      {/* İSTATİSTİKLER */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Toplam Blog" value={totalPosts} icon="fa-newspaper" color="bg-blue-50 text-blue-600" />
        <StatCard title="Toplam Mesaj" value={totalMessages} icon="fa-envelope" color="bg-purple-50 text-purple-600" />
        <StatCard title="Aktif Araçlar" value={activeTools} icon="fa-screwdriver-wrench" color="bg-orange-50 text-orange-600" />
        <StatCard title="Okunmamış Mesaj" value={unreadMessages} icon="fa-bell" color="bg-red-50 text-red-600 animate-pulse" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* GRAFİK ALANI */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-slate-800">Son 7 Günlük Trafik</h3>
            <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-lg">
              <i className="fa-solid fa-users mr-1"></i> {weeklyTotal} Ziyaret
            </span>
          </div>
          
          <div className="h-[300px] w-full">
             {/* Hazırladığımız gerçek veriyi gönderiyoruz */}
             <TrafficChart data={chartData} />
          </div>
        </div>

        {/* SON MESAJLAR */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col">
          <h3 className="font-bold text-slate-800 mb-4">Son Mesajlar</h3>
          <div className="space-y-4 flex-1">
            {latestMessages.length === 0 ? (
              <p className="text-sm text-slate-400 text-center py-4">Henüz mesaj yok.</p>
            ) : (
              latestMessages.map((msg: any) => (
                <Link href={`/admin/messages/${msg.id}`} key={msg.id} className="flex items-start gap-3 pb-3 border-b border-slate-50 last:border-0 hover:bg-slate-50 p-2 rounded-lg transition-colors">
                  <div className={`w-2 h-2 mt-2 rounded-full flex-shrink-0 ${msg.isRead ? 'bg-slate-300' : 'bg-red-500 animate-pulse'}`}></div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-bold text-slate-700 truncate">{msg.name}</h4>
                    <p className="text-xs text-slate-500 truncate">{msg.subject}</p>
                    <span className="text-[10px] text-slate-400">
                      {new Date(msg.createdAt).toLocaleDateString("tr-TR")}
                    </span>
                  </div>
                </Link>
              ))
            )}
          </div>
          <Link href="/admin/messages" className="w-full mt-4 text-sm text-blue-600 font-medium hover:text-blue-800 flex items-center justify-center gap-1 py-2 rounded-lg hover:bg-blue-50 transition-colors">
            Tümünü Gör <i className="fa-solid fa-arrow-right"></i>
          </Link>
        </div>

      </div>
    </div>
  );
}