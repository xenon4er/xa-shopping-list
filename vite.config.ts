import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";
import path from "node:path";

// https://vitejs.dev/config/
export default defineConfig({
    plugins: [
        react(),
        VitePWA({
            // Стратегия generateSW — мгновенный запуск без интернета.
            strategies: "generateSW",
            registerType: "autoUpdate",
            includeAssets: ["favicon.svg", "apple-touch-icon.png"],
            manifest: {
                name: "Умный список покупок",
                short_name: "Список",
                description:
                    "Быстрый локальный список покупок с умными подсказками и режимом «В магазине».",
                theme_color: "#16a34a",
                background_color: "#ffffff",
                display: "standalone",
                orientation: "portrait",
                start_url: "/xa-shopping-list/",
                scope: "/",
                lang: "ru",
                icons: [
                    {
                        src: "pwa-192x192.png",
                        sizes: "192x192",
                        type: "image/png",
                    },
                    {
                        src: "pwa-512x512.png",
                        sizes: "512x512",
                        type: "image/png",
                    },
                    {
                        src: "pwa-512x512.png",
                        sizes: "512x512",
                        type: "image/png",
                        purpose: "maskable",
                    },
                ],
            },
            workbox: {
                globPatterns: ["**/*.{js,css,html,svg,png,ico,woff2}"],
                cleanupOutdatedCaches: true,
                clientsClaim: true,
                navigateFallback: "index.html",
            },
            devOptions: {
                enabled: false,
            },
        }),
    ],
    resolve: {
        alias: {
            "@": path.resolve(import.meta.dirname, "./src"),
        },
    },
    base: "/xa-shopping-list/",
});
