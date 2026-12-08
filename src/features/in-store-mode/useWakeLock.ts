import { useEffect, useRef } from "react";

/**
 * Блокировка сна экрана через Screen Wake Lock API.
 *
 * Пока `active === true`, экран устройства не гаснет. При уходе со страницы
 * (или смене вкладки) блокировка автоматически перезапрашивается — браузер
 * снимает её при потере видимости.
 *
 * @param active включать ли блокировку (режим «В магазине»).
 */
export function useWakeLock(active: boolean): void {
    const sentinelRef = useRef<WakeLockSentinel | null>(null);

    useEffect(() => {
        let cancelled = false;

        const isSupported =
            typeof navigator !== "undefined" && "wakeLock" in navigator;

        const request = async () => {
            if (!active || !isSupported) return;
            try {
                const sentinel = await navigator.wakeLock.request("screen");
                if (cancelled) {
                    await sentinel.release().catch(() => undefined);
                    return;
                }
                sentinelRef.current = sentinel;
            } catch {
                // Пользователь может отклонить запрос или API недоступен — тихо игнорируем.
            }
        };

        const release = () => {
            const sentinel = sentinelRef.current;
            sentinelRef.current = null;
            if (sentinel) {
                sentinel.release().catch(() => undefined);
            }
        };

        const handleVisibilityChange = () => {
            if (document.visibilityState === "visible" && active) {
                void request();
            }
        };

        if (active && isSupported) {
            void request();
            document.addEventListener(
                "visibilitychange",
                handleVisibilityChange,
            );
        }

        return () => {
            cancelled = true;
            document.removeEventListener(
                "visibilitychange",
                handleVisibilityChange,
            );
            release();
        };
    }, [active]);
}
