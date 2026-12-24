import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const search = request.nextUrl.searchParams.get("q")?.trim().slice(0, 80);
  try {
    const games = await db.game.findMany({
      where: {
        isActive: true,
        ...(search ? { name: { contains: search, mode: "insensitive" } } : {}),
        ...(request.nextUrl.searchParams.get("section") ? { sections: { has: request.nextUrl.searchParams.get("section")! } } : {}),
      },
      select: {
        id: true,
        name: true,
        slug: true,
        description: true,
        imageUrl: true,
        sections: true,
        packages: {
          where: { isActive: true },
          select: { id: true, name: true, amount: true, price: true },
          orderBy: { amount: "asc" },
        },
      },
      orderBy: { name: "asc" },
      take: 100,
    });
    return NextResponse.json({ data: games });
  } catch {
    return NextResponse.json({ error: "تعذر تحميل الألعاب حالياً." }, { status: 503 });
  }
}
