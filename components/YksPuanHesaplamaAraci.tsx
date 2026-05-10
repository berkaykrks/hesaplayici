"use client";

import { useState, useEffect } from "react";

// --- DÜZELTME: InputGroup'u DIŞARI aldık. Artık atma yapmaz! ---
const InputGroup = ({ label, obj, setFunc, field }: any) => (
  <div className="flex items-center justify-between mb-3 bg-slate-50 p-2 rounded-lg border border-slate-100">
    <span className="text-sm font-bold text-slate-700 w-24">{label}</span>
    <div className="flex items-center gap-2">
      <input
        type="number"
        placeholder="D"
        className="w-12 h-9 text-center border border-slate-200 rounded-md focus:outline-none focus:border-blue-500 font-bold text-emerald-600 bg-white"
        value={obj[field].d || ""}
        onChange={(e) => setFunc((prev: any) => ({ ...prev, [field]: { ...prev[field], d: parseFloat(e.target.value) } }))}
      />
      <input
        type="number"
        placeholder="Y"
        className="w-12 h-9 text-center border border-slate-200 rounded-md focus:outline-none focus:border-red-500 font-bold text-red-500 bg-white"
        value={obj[field].y || ""}
        onChange={(e) => setFunc((prev: any) => ({ ...prev, [field]: { ...prev[field], y: parseFloat(e.target.value) } }))}
      />
      <div className="w-12 h-9 flex items-center justify-center bg-slate-200 rounded-md text-xs font-bold text-slate-600">
        {obj[field].net.toFixed(2)}
      </div>
    </div>
  </div>
);

export default function YksHesaplama() {
  // --- STATE'LER ---
  const [obp, setObp] = useState<number | "">(""); 
  const [kirikObp, setKirikObp] = useState(false); 

  // TYT Dersleri 
  const [tyt, setTyt] = useState({
    turkce: { d: 0, y: 0, net: 0 },
    sosyal: { d: 0, y: 0, net: 0 },
    mat: { d: 0, y: 0, net: 0 },
    fen: { d: 0, y: 0, net: 0 },
  });

  // AYT Dersleri
  const [ayt, setAyt] = useState({
    mat: { d: 0, y: 0, net: 0 },
    fizik: { d: 0, y: 0, net: 0 },
    kimya: { d: 0, y: 0, net: 0 },
    biyoloji: { d: 0, y: 0, net: 0 },
    edebiyat: { d: 0, y: 0, net: 0 },
    tarih1: { d: 0, y: 0, net: 0 },
    cografya1: { d: 0, y: 0, net: 0 },
    tarih2: { d: 0, y: 0, net: 0 },
    cografya2: { d: 0, y: 0, net: 0 },
    felsefe: { d: 0, y: 0, net: 0 },
    din: { d: 0, y: 0, net: 0 },
  });

  // Sonuçlar
  const [sonuc, setSonuc] = useState<any>(null);

  // --- NET HESAPLAMA MOTORU ---
  useEffect(() => {
    const calcNet = (d: number, y: number) => Math.max(0, d - y / 4);

    setTyt(prev => ({
      ...prev,
      turkce: { ...prev.turkce, net: calcNet(prev.turkce.d, prev.turkce.y) },
      sosyal: { ...prev.sosyal, net: calcNet(prev.sosyal.d, prev.sosyal.y) },
      mat: { ...prev.mat, net: calcNet(prev.mat.d, prev.mat.y) },
      fen: { ...prev.fen, net: calcNet(prev.fen.d, prev.fen.y) },
    }));

    setAyt(prev => ({
      ...prev,
      mat: { ...prev.mat, net: calcNet(prev.mat.d, prev.mat.y) },
      fizik: { ...prev.fizik, net: calcNet(prev.fizik.d, prev.fizik.y) },
      kimya: { ...prev.kimya, net: calcNet(prev.kimya.d, prev.kimya.y) },
      biyoloji: { ...prev.biyoloji, net: calcNet(prev.biyoloji.d, prev.biyoloji.y) },
      edebiyat: { ...prev.edebiyat, net: calcNet(prev.edebiyat.d, prev.edebiyat.y) },
      tarih1: { ...prev.tarih1, net: calcNet(prev.tarih1.d, prev.tarih1.y) },
      cografya1: { ...prev.cografya1, net: calcNet(prev.cografya1.d, prev.cografya1.y) },
      tarih2: { ...prev.tarih2, net: calcNet(prev.tarih2.d, prev.tarih2.y) },
      cografya2: { ...prev.cografya2, net: calcNet(prev.cografya2.d, prev.cografya2.y) },
      felsefe: { ...prev.felsefe, net: calcNet(prev.felsefe.d, prev.felsefe.y) },
      din: { ...prev.din, net: calcNet(prev.din.d, prev.din.y) },
    }));

  }, [
    tyt.turkce.d, tyt.turkce.y, tyt.sosyal.d, tyt.sosyal.y, tyt.mat.d, tyt.mat.y, tyt.fen.d, tyt.fen.y,
    ayt.mat.d, ayt.mat.y, ayt.fizik.d, ayt.fizik.y, ayt.kimya.d, ayt.kimya.y, ayt.biyoloji.d, ayt.biyoloji.y,
    ayt.edebiyat.d, ayt.edebiyat.y, ayt.tarih1.d, ayt.tarih1.y, ayt.cografya1.d, ayt.cografya1.y,
    ayt.tarih2.d, ayt.tarih2.y, ayt.cografya2.d, ayt.cografya2.y, ayt.felsefe.d, ayt.felsefe.y, ayt.din.d, ayt.din.y
  ]);

  // --- PUAN HESAPLAMA ---
  const hesapla = () => {
    // 1. TYT Puanı (Ham)
    const tytPuan = 100 + (tyt.turkce.net * 3.3) + (tyt.sosyal.net * 3.4) + (tyt.mat.net * 3.3) + (tyt.fen.net * 3.4);

    // 2. AYT Puanları (Ham)
    const sayisalHam = (tytPuan * 0.4) + 
                       (ayt.mat.net * 3.0) + 
                       (ayt.fizik.net * 2.85) + (ayt.kimya.net * 3.07) + (ayt.biyoloji.net * 3.07) + 
                       60;

    const eaHam = (tytPuan * 0.4) + 
                  (ayt.mat.net * 3.0) + 
                  (ayt.edebiyat.net * 3.0) + (ayt.tarih1.net * 2.8) + (ayt.cografya1.net * 3.33) + 
                  60;

    const sozelHam = (tytPuan * 0.4) + 
                     (ayt.edebiyat.net * 3.0) + (ayt.tarih1.net * 2.8) + (ayt.cografya1.net * 3.33) +
                     (ayt.tarih2.net * 2.91) + (ayt.cografya2.net * 2.91) + (ayt.felsefe.net * 3.0) + (ayt.din.net * 3.33) + 
                     60;

    // 3. Yerleştirme Puanları (OBP Eklenmiş)
    const obpPuani = (typeof obp === "number" ? obp : 0) * (kirikObp ? 0.3 : 0.6);

    setSonuc({
      tyt: { ham: tytPuan, yer: tytPuan + obpPuani },
      say: { ham: sayisalHam, yer: sayisalHam + obpPuani },
      ea:  { ham: eaHam, yer: eaHam + obpPuani },
      soz: { ham: sozelHam, yer: sozelHam + obpPuani },
      obpEk: obpPuani
    });
  };

  return (
    <div className="min-h-screen bg-cyan-50/30 pt-32 pb-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-2">
            YKS Puan Hesaplama <span className="text-cyan-600">(2026)</span>
          </h1>
          <p className="text-slate-500">
            TYT ve AYT netlerinizi girin, Ham ve Yerleştirme puanlarınızı hesaplayın.
          </p>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
          <div className="xl:col-span-8 space-y-6">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex flex-col sm:flex-row gap-6 items-center">
                <div className="flex-1 w-full">
                    <label className="block text-sm font-bold text-slate-700 mb-2">Diploma Notu (OBP)</label>
                    <div className="relative">
                        <input
                            type="number"
                            placeholder="Örn: 85.50"
                            max="100"
                            value={obp}
                            onChange={(e) => setObp(parseFloat(e.target.value))}
                            className="w-full pl-4 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                        />
                    </div>
                </div>
                <div className="flex items-center gap-3 bg-yellow-50 p-3 rounded-xl border border-yellow-100 cursor-pointer" onClick={() => setKirikObp(!kirikObp)}>
                    <div className={`w-6 h-6 rounded border flex items-center justify-center ${kirikObp ? "bg-yellow-500 border-yellow-500 text-white" : "bg-white border-slate-300"}`}>
                        {kirikObp && <i className="fa-solid fa-check text-xs"></i>}
                    </div>
                    <div className="text-sm select-none">
                        <div className="font-bold text-slate-800">Kırık OBP Uygula</div>
                        <div className="text-xs text-slate-500">Geçen sene yerleştim</div>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-blue-100">
                    <div className="flex items-center gap-2 mb-4 pb-2 border-b border-blue-50">
                        <h3 className="font-bold text-blue-900">TYT (1. Oturum)</h3>
                    </div>
                    <div className="flex justify-between text-xs font-bold text-slate-400 mb-2 px-2">
                        <span>Ders</span>
                        <div className="flex gap-5 pr-2"><span>D</span><span>Y</span><span>NET</span></div>
                    </div>
                    <InputGroup label="Türkçe (40)" obj={tyt} setFunc={setTyt} field="turkce" />
                    <InputGroup label="Sosyal (20)" obj={tyt} setFunc={setTyt} field="sosyal" />
                    <InputGroup label="Matematik (40)" obj={tyt} setFunc={setTyt} field="mat" />
                    <InputGroup label="Fen (20)" obj={tyt} setFunc={setTyt} field="fen" />
                </div>

                <div className="bg-white p-6 rounded-2xl shadow-sm border border-cyan-100">
                    <div className="flex items-center gap-2 mb-4 pb-2 border-b border-cyan-50">
                        <h3 className="font-bold text-cyan-900">AYT (2. Oturum)</h3>
                    </div>
                    <div className="space-y-4">
                        <div>
                            <h4 className="text-xs font-bold text-slate-400 uppercase mb-2">Sayısal</h4>
                            <InputGroup label="Matematik (40)" obj={ayt} setFunc={setAyt} field="mat" />
                            <InputGroup label="Fizik (14)" obj={ayt} setFunc={setAyt} field="fizik" />
                            <InputGroup label="Kimya (13)" obj={ayt} setFunc={setAyt} field="kimya" />
                            <InputGroup label="Biyoloji (13)" obj={ayt} setFunc={setAyt} field="biyoloji" />
                        </div>
                        <div>
                            <h4 className="text-xs font-bold text-slate-400 uppercase mb-2 mt-4">EA / Sözel</h4>
                            <InputGroup label="Edebiyat (24)" obj={ayt} setFunc={setAyt} field="edebiyat" />
                            <InputGroup label="Tarih-1 (10)" obj={ayt} setFunc={setAyt} field="tarih1" />
                            <InputGroup label="Coğrafya-1 (6)" obj={ayt} setFunc={setAyt} field="cografya1" />
                            <InputGroup label="Tarih-2 (11)" obj={ayt} setFunc={setAyt} field="tarih2" />
                            <InputGroup label="Coğrafya-2 (11)" obj={ayt} setFunc={setAyt} field="cografya2" />
                            <InputGroup label="Felsefe (12)" obj={ayt} setFunc={setAyt} field="felsefe" />
                            <InputGroup label="Din Kül. (6)" obj={ayt} setFunc={setAyt} field="din" />
                        </div>
                    </div>
                </div>
            </div>

            <button
                onClick={hesapla}
                className="w-full py-4 bg-slate-900 text-white font-bold text-lg rounded-2xl shadow-xl shadow-slate-900/20 hover:bg-slate-800 transition-all active:scale-95"
            >
                PUAN HESAPLA
            </button>
          </div>

          <div className="xl:col-span-4 space-y-6 sticky top-32">
            {sonuc ? (
                <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden">
                    <div className="bg-cyan-600 p-6 text-white text-center">
                        <h3 className="font-bold text-xl">Sonuç Tablosu</h3>
                        <p className="text-cyan-100 text-sm">OBP Eklenmiş Puanlar</p>
                    </div>
                    <div className="p-6 space-y-4">
                        <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
                            <span className="font-bold text-blue-900 block mb-1">TYT Puanı</span>
                            <div className="text-2xl font-black text-slate-800">{sonuc.tyt.yer.toFixed(2)}</div>
                        </div>
                        <div className="bg-emerald-50 p-4 rounded-xl border border-emerald-100">
                            <span className="font-bold text-emerald-900 block mb-1">SAYISAL</span>
                            <div className="text-3xl font-black text-emerald-600">{sonuc.say.yer.toFixed(2)}</div>
                        </div>
                        <div className="bg-orange-50 p-4 rounded-xl border border-orange-100">
                            <span className="font-bold text-orange-900 block mb-1">EŞİT AĞIRLIK</span>
                            <div className="text-3xl font-black text-orange-600">{sonuc.ea.yer.toFixed(2)}</div>
                        </div>
                        <div className="bg-purple-50 p-4 rounded-xl border border-purple-100">
                            <span className="font-bold text-purple-900 block mb-1">SÖZEL</span>
                            <div className="text-3xl font-black text-purple-600">{sonuc.soz.yer.toFixed(2)}</div>
                        </div>
                        <div className="mt-4 pt-4 border-t border-slate-100 text-center text-xs text-slate-400">
                            Eklenen Okul Puanı: <strong className="text-slate-600">+{sonuc.obpEk.toFixed(2)}</strong>
                        </div>
                    </div>
                </div>
            ) : (
                <div className="bg-white rounded-3xl border-2 border-dashed border-slate-200 p-8 flex flex-col items-center justify-center text-center opacity-60 min-h-[400px]">
                    <h3 className="font-bold text-slate-600">Hedefini Belirle</h3>
                    <p className="text-slate-400 text-sm mt-2">Netlerini gir ve hesapla.</p>
                </div>
            )}
            
            {/* Bilgi Kutusu Burada! */}
            <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 text-sm text-slate-500">
                <h4 className="font-bold text-slate-800 mb-2">Simülasyon Hakkında</h4>
                <p>
                    Bu araç, ÖSYM'nin geçmiş yıllardaki standart sapma ve katsayı ortalamalarını baz alarak yaklaşık bir sonuç üretir. Gerçek sınavda standart sapmaya göre puanlar ±5-10 puan değişebilir.
                </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}