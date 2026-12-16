import type { CapacitorConfig } from "@capacitor/cli";

// Em dev: CAP_SERVER_URL=http://192.168.x.x:3000 pnpm sync (o valor é gravado no projeto nativo no sync)
const serverUrl = process.env.CAP_SERVER_URL ?? "https://kfokar.com.br";
const isProd = !process.env.CAP_SERVER_URL;

const config: CapacitorConfig = {
  appId: "br.com.kfokar.app",
  appName: "Fokar",
  webDir: "www",
  // O site detecta o app por este trecho do user agent (ver apps/web/src/lib/native-app.ts) — manter em sincronia
  appendUserAgent: "FokarApp/1.0",
  backgroundColor: "#f7f5f2",
  server: {
    url: serverUrl,
    cleartext: serverUrl.startsWith("http://"),
    errorPath: "offline.html",
    ...(isProd
      ? { allowNavigation: ["kfokar.com.br", "www.kfokar.com.br"] }
      : {}),
  },
  plugins: {
    SplashScreen: {
      launchAutoHide: true,
      launchShowDuration: 1500,
      backgroundColor: "#f7f5f2",
      showSpinner: false,
    },
    PushNotifications: {
      presentationOptions: ["badge", "sound", "alert", "banner", "list"],
    },
  },
};

export default config;
