import { useCallback } from "react";
import { db } from "@/db/schema";

/**
 * Завершение похода в магазин.
 *
 * В одной транзакции:
 *  1. сохраняет все отмеченные товары как единую корзину в `purchaseHistory`;
 *  2. увеличивает `buyCount` и обновляет `lastBoughtAt` в `productStats`;
 *  3. удаляет купленные позиции из `activeItems`.
 *
 * @returns асинхронную функцию завершения покупок.
 */
export function useFinishShopping(): () => Promise<void> {
    return useCallback(async () => {
        await db.transaction(
            "rw",
            db.activeItems,
            db.productStats,
            db.purchaseHistory,
            async () => {
                const checked = (await db.activeItems.toArray()).filter(
                    (item) => item.isChecked,
                );

                if (checked.length === 0) return;

                const now = Date.now();

                await db.purchaseHistory.add({
                    date: now,
                    items: checked.map((item) => item.normalizedName),
                });

                for (const item of checked) {
                    const stat = await db.productStats.get(item.normalizedName);
                    if (stat) {
                        await db.productStats.update(item.normalizedName, {
                            buyCount: stat.buyCount + 1,
                            lastBoughtAt: now,
                            displayName: item.name,
                            category: item.category,
                        });
                    } else {
                        await db.productStats.put({
                            normalizedName: item.normalizedName,
                            displayName: item.name,
                            buyCount: 1,
                            lastBoughtAt: now,
                            category: item.category,
                        });
                    }
                }

                const ids = checked
                    .map((item) => item.id)
                    .filter((id): id is number => id !== undefined);

                await db.activeItems.bulkDelete(ids);
            },
        );
    }, []);
}
