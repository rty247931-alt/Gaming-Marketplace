import { NextResponse } from "next/server";
import { handleUpload } from "@vercel/blob/client";
import { requireStaff } from "@/lib/auth";

export const runtime = "nodejs";

const IMAGE_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
  "image/svg+xml",
  "image/x-icon",
  "image/vnd.microsoft.icon",
];

const VIDEO_TYPES = ["video/mp4", "video/webm", "video/quicktime"];

export async function POST(request: Request) {
  try {
    const bodyText = await request.text();
    if (!bodyText.trim()) {
      return NextResponse.json(
        { error: "طلب الرفع وصل فارغاً. أعد اختيار الصورة وحاول مرة أخرى." },
        { status: 400 },
      );
    }

    let body: unknown;
    try {
      body = JSON.parse(bodyText);
    } catch {
      return NextResponse.json(
        { error: "بيانات طلب رفع الصورة غير مكتملة. أعد المحاولة." },
        { status: 400 },
      );
    }

    const result = await handleUpload({
      body,
      request,
      onBeforeGenerateToken: async (_pathname, clientPayload) => {
        const staff = await requireStaff();
        if (!staff) {
          throw new Error("يجب تسجيل الدخول بحساب من فريق المتجر");
        }

        let kind = "image";
        try {
          const payload = JSON.parse(clientPayload || "{}");
          kind = payload.kind || "image";
        } catch {
          throw new Error("نوع الملف المرفوع غير صالح");
        }

        const isVideo = kind === "video";
        return {
          allowedContentTypes: isVideo ? VIDEO_TYPES : IMAGE_TYPES,
          maximumSizeInBytes: isVideo ? 100 * 1024 * 1024 : 10 * 1024 * 1024,
          addRandomSuffix: true,
          tokenPayload: JSON.stringify({ userId: staff.id }),
        };
      },
      onUploadCompleted: async () => {},
    });

    return NextResponse.json(result);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "تعذر رفع الملف";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
