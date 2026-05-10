import { NextResponse } from "next/server";

export async function GET() {
  try {
    // Sunucu tarafında Binance'e istek atıyoruz (Burası engellenmez)
    const [resOns, resDolar] = await Promise.all([
      fetch("https://api.binance.com/api/v3/ticker/price?symbol=PAXGUSDT", { next: { revalidate: 10 } }),
      fetch("https://api.binance.com/api/v3/ticker/price?symbol=USDTTRY", { next: { revalidate: 10 } })
    ]);

    if (!resOns.ok || !resDolar.ok) {
      throw new Error("Binance API Hatası");
    }

    const dataOns = await resOns.json();
    const dataDolar = await resDolar.json();

    return NextResponse.json({
      ons: parseFloat(dataOns.price),
      dolar: parseFloat(dataDolar.price),
      success: true
    });

  } catch (error) {
    return NextResponse.json({ success: false }, { status: 500 });
  }
}