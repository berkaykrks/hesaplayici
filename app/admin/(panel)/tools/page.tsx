import { prisma } from "@/lib/prisma";
import ToolToggle from "@/components/admin/ToolToggle";

export default async function ToolsPage() {
  const tools = await prisma.tool.findMany({
    orderBy: { title: "asc" },
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Hesaplama Araçları</h2>
          <p className="text-slate-500">Sitedeki araçların durumunu yönet.</p>
        </div>
        <a 
          href="/api/tools/seed" 
          target="_blank"
          className="bg-slate-800 hover:bg-slate-900 text-white px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2"
        >
          <i className="fa-solid fa-rotate"></i> Listeyi Güncelle
        </a>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        {tools.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-slate-500 mb-4">Veritabanında henüz araç yok.</p>
            <p className="text-sm text-blue-500">Yukarıdaki "Listeyi Güncelle" butonuna bas.</p>
          </div>
        ) : (
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100 text-slate-500 text-xs uppercase">
                <th className="p-4">Araç Adı</th>
                <th className="p-4">Slug (URL)</th>
                {/* Görüntülenme TH başlığını buradan sildim */}
                <th className="p-4 text-right">Durum</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {tools.map((tool: any) => (
                <tr key={tool.id} className="hover:bg-slate-50/50">
                  <td className="p-4 font-bold text-slate-700">{tool.title}</td>
                  <td className="p-4 text-slate-500 text-sm font-mono">{tool.slug}</td>
                  {/* Görüntülenme TD hücresini buradan sildim */}
                  <td className="p-4 text-right">
                    <ToolToggle id={tool.id} initialState={tool.isActive} />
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