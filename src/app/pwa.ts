import { registerSW } from "virtual:pwa-register";

/**
 * Регистрирует service worker PWA (стратегия generateSW).
 * В dev-режиме service worker отключён в `vite.config.ts`.
 */
export function registerServiceWorker(): void {
    if (import.meta.env.DEV) return;

    registerSW({
        immediate: true,
        onNeedRefresh() {
            // При необходимости здесь можно показать тост «Доступно обновление».
        },
        onOfflineReady() {
            // Приложение готово к работе офлайн.
        },
    });
}
