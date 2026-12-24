import { ImageResponse } from "next/og";

export const size = { width: 512, height: 512 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", borderRadius: 112, background: "linear-gradient(145deg,#211039,#080610)", border: "14px solid #a832db", color: "white", fontSize: 260, fontWeight: 900, letterSpacing: -18 }}>
      N
    </div>,
    { ...size }
  );
}
