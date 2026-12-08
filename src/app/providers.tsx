import { useEffect, type ReactNode } from "react";
import { db } from "@/db/schema";

interface AppProvidersProps {
    children: ReactNode;
}

/**
 * Инициализация приложения: открывает локальную базу данных (IndexedDB/Dexie)
 * при первом монтировании. Dexie — синглтон, поэтому отдельный React-контекст
 * не требуется; здесь же удобно разместить будущие провайдеры (тема, тосты).
 */
export function AppProviders({ children }: AppProvidersProps) {
    useEffect(() => {
        void db.open().catch((error) => {
            console.error("Не удалось открыть локальную базу данных", error);
        });
    }, []);

    return <>{children}</>;
}
