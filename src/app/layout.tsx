import type { Metadata } from "next";
import InstallPrompt from "@/components/InstallPrompt";
import BackButton from "@/components/BackButton";
import "./globals.css";

export const metadata: Metadata = {
  title: "نوفا ستور | متجر الألعاب والمنتجات الرقمية",
  description: "نوفا ستور - تصفح باقات شحن الألعاب والمنتجات الرقمية في تجربة عربية سهلة وواضحة.",
  manifest: "/manifest.webmanifest",
  icons: {
    icon: "/icon",
    apple: "/apple-icon"
  },
  appleWebApp: {
    capable: true,
    title: "NOVA",
    statusBarStyle: "black-translucent"
  },
  applicationName: "NOVA Store",
  formatDetection: { telephone: false }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ar" dir="rtl"><body><BackButton />{children}<InstallPrompt /></body></html>;
}
