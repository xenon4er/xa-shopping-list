import { useLiveQuery } from "dexie-react-hooks";
import { db } from "@/db/schema";
import type { ProductStat } from "@/shared/lib/types";

/**
 * Возвращает топ товаров «Часто берёте» из статистики покупок,
 * исключая позиции, уже присутствующие в текущем списке.
 *
 * @param limit            сколько товаров вернуть (по умолчанию 8);
 * @param excludeNormalized нормализованные имена, которые нужно исключить.
 */
export function useFrequentItems(
    limit = 8,
    excludeNormalized: string[] = [],
): ProductStat[] {
    const stats = useLiveQuery(
        () => db.productStats.orderBy("buyCount").reverse().toArray(),
        [],
    );

    if (!stats) return [];

    const exclude = new Set(excludeNormalized);
    return stats
        .filter(
            (stat) => stat.buyCount > 0 && !exclude.has(stat.normalizedName),
        )
        .slice(0, limit);
}
