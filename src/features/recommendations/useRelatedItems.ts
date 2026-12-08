import { useMemo } from "react";
import { useLiveQuery } from "dexie-react-hooks";
import { db } from "@/db/schema";
import type { CategoryId } from "@/shared/lib/types";

/** Рекомендация «с этим товаром покупают». */
export interface RelatedSuggestion {
    normalizedName: string;
    displayName: string;
    category: CategoryId | null;
    /** Оценка силы связи (суммарное перекрытие корзин). */
    score: number;
}

/**
 * Анализирует текущий список, находит прошлые похожие корзины в
 * `purchaseHistory` и предлагает частые сопутствующие товары.
 *
 * Алгоритм: для каждой корзины считаем пересечение с текущим списком;
 * каждый «лишний» товар из такой корзины получает вес, равный размеру
 * пересечения. Товары с наибольшим суммарным весом попадают в подсказки.
 *
 * @param currentNormalized нормализованные имена товаров текущего списка.
 * @param limit             сколько подсказок вернуть.
 */
export function useRelatedItems(
    currentNormalized: string[],
    limit = 5,
): RelatedSuggestion[] {
    const history = useLiveQuery(() => db.purchaseHistory.toArray(), []);
    const stats = useLiveQuery(() => db.productStats.toArray(), []);

    // Стабильный ключ зависимости вместо массива.
    const currentKey = [...currentNormalized].sort().join("|");

    return useMemo(() => {
        const current = currentKey ? currentKey.split("|") : [];
        if (current.length === 0 || !history || history.length === 0) return [];

        const currentSet = new Set(current);
        const scores = new Map<string, number>();

        for (const basket of history) {
            const overlap = basket.items.reduce(
                (count, item) => count + (currentSet.has(item) ? 1 : 0),
                0,
            );
            if (overlap === 0) continue;

            for (const item of basket.items) {
                if (currentSet.has(item)) continue;
                scores.set(item, (scores.get(item) ?? 0) + overlap);
            }
        }

        const statByName = new Map(
            (stats ?? []).map((stat) => [stat.normalizedName, stat]),
        );

        return [...scores.entries()]
            .sort((a, b) => b[1] - a[1])
            .slice(0, limit)
            .map(([normalizedName, score]) => {
                const stat = statByName.get(normalizedName);
                return {
                    normalizedName,
                    displayName: stat?.displayName ?? normalizedName,
                    category: stat?.category ?? null,
                    score,
                };
            });
    }, [currentKey, history, stats, limit]);
}
