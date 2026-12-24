import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "نوفا ستور | متجر الألعاب والمنتجات الرقمية",
  description: "نوفا ستور - تصفح باقات شحن الألعاب والمنتجات الرقمية في تجربة عربية سهلة وواضحة.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ar" dir="rtl"><body>{children}</body></html>;
}
