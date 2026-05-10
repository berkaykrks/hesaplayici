import Link from "next/link";
import { prisma } from "@/lib/prisma";

export default async function MessagesPage() {
  // Mesajları tarihe göre (en yeni en üstte) getir
  const messages = await prisma.contact.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Gelen Kutusu</h2>
          <p className="text-slate-500">Ziyaretçilerinden gelen mesajlar.</p>
        </div>
        <div className="bg-blue-50 text-blue-600 px-4 py-2 rounded-lg font-bold text-sm">
          Toplam: {messages.length} Mesaj
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        {messages.length === 0 ? (
          <div className="text-center py-12 text-slate-400">
            <i className="fa-regular fa-envelope-open text-4xl mb-3"></i>
            <p>Henüz hiç mesaj yok.</p>
          </div>
        ) : (
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100 text-slate-500 text-xs uppercase">
                <th className="p-4">Durum</th>
                <th className="p-4">Gönderen</th>
                <th className="p-4">Konu</th>
                <th className="p-4">Tarih</th>
                <th className="p-4 text-right">İşlem</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {messages.map((msg: any) => (
                <tr key={msg.id} className={`hover:bg-slate-50/50 transition-colors ${!msg.isRead ? "bg-blue-50/30" : ""}`}>
                  <td className="p-4">
                    {msg.isRead ? (
                      <span className="text-slate-400 text-xs border border-slate-200 px-2 py-1 rounded">Okundu</span>
                    ) : (
                      <span className="bg-red-100 text-red-600 text-xs font-bold px-2 py-1 rounded animate-pulse">YENİ</span>
                    )}
                  </td>
                  <td className={`p-4 ${!msg.isRead ? "font-bold text-slate-800" : "text-slate-600"}`}>
                    {msg.name}
                  </td>
                  <td className="p-4 text-slate-600">
                    {msg.subject}
                  </td>
                  <td className="p-4 text-sm text-slate-400">
                    {new Date(msg.createdAt).toLocaleDateString("tr-TR")}
                  </td>
                  <td className="p-4 text-right">
                    <Link href={`/admin/messages/${msg.id}`} className="text-blue-600 hover:text-blue-800 font-medium text-sm">
                      Oku <i className="fa-solid fa-arrow-right ml-1"></i>
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}