import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "NOVA Store",
    short_name: "NOVA",
    description: "متجر نوفا للألعاب والمنتجات الرقمية",
    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#080610",
    theme_color: "#080610",
    lang: "ar",
    dir: "rtl",
    icons: [
      { src: "/icon", sizes: "512x512", type: "image/png", purpose: "any maskable" }
    ]
  };
}
