import { NextRequest, NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ name: string }> }
) {
  try {
    const { name } = await context.params;

    const filePath = path.join(process.cwd(), "uploads", name);
    const file = await fs.readFile(filePath);

    return new NextResponse(file, {
      headers: {
        "Cache-Control": "no-store",
        "Content-Type": "image/*",
      },
    });
  } catch {
    return new NextResponse("Not found", { status: 404 });
  }
}
