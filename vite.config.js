import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: "autoUpdate",
      includeAssets: ["icon-192.png", "icon-512.png"],
      manifest: {
        name: "Diet Plan App",          // full name (rename if you like)
        short_name: "Diet Plan",        // name under the phone icon
        description: "Personalised healthy meal plans and reminders",
        theme_color: "#0b1220",
        background_color: "#0b1220",
        display: "standalone",          // opens without browser bars
        start_url: "/",
        icons: [
          { src: "icon-192.png", sizes: "192x192", type: "image/png" },
          { src: "icon-512.png", sizes: "512x512", type: "image/png" },
          { src: "icon-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
        ],
      },
      workbox: {
        importScripts: ["notification-sw.js"], // our notification-click code
      },
    }),
  ],
});