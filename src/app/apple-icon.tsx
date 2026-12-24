import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", borderRadius: 38, background: "linear-gradient(145deg,#211039,#080610)", border: "6px solid #a832db", color: "white", fontSize: 105, fontWeight: 900, letterSpacing: -8 }}>
      N
    </div>,
    { ...size }
  );
}
