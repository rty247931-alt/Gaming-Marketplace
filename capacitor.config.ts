import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "com.novastore.app",
  appName: "NOVA Store",
  webDir: "www",
  server: {
    url: "https://novastore-shop.vercel.app",
    cleartext: false,
    androidScheme: "https"
  },
  android: {
    allowMixedContent: false
  }
};

export default config;
