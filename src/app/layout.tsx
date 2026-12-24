import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NovaStore | Gaming & Digital Store",
  description: "NovaStore - شحن الألعاب وحسابات الألعاب وجميع مستلزمات الجيمينج.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ar" dir="rtl"><body>{children}</body></html>;
}
