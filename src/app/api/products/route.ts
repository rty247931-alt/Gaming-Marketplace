import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;
  const search = params.get("q")?.trim().slice(0, 80);
  const page = Math.max(1, Math.min(1000, Number(params.get("page")) || 1));
  const requestedLimit = Number(params.get("limit")) || 20;
  const limit = Math.max(1, Math.min(50, requestedLimit));

  try {
    const where = {
      isActive: true,
      ...(search ? { name: { contains: search, mode: "insensitive" as const } } : {}),
    };
    const [data, total] = await db.$transaction([
      db.product.findMany({
        where,
        select: {
          id: true,
          name: true,
          slug: true,
          description: true,
          price: true,
          stock: true,
          imageUrl: true,
        },
        orderBy: { createdAt: "desc" },
        skip: (page - 1) * limit,
        take: limit,
      }),
      db.product.count({ where }),
    ]);
    return NextResponse.json({
      data,
      pagination: { page, limit, total, pages: Math.ceil(total / limit) },
    });
  } catch {
    return NextResponse.json({ error: "تعذر تحميل المنتجات حالياً." }, { status: 503 });
  }
}
