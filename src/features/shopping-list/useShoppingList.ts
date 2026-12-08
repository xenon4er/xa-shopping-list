import { useLiveQuery } from "dexie-react-hooks";
import { db } from "@/db/schema";
import { detectCategory } from "@/shared/lib/categories";
import { normalizeName, prettifyName } from "@/shared/lib/normalize";
import type { ActiveItem, CategoryId } from "@/shared/lib/types";

/**
 * Реактивно возвращает текущий список покупок, отсортированный по времени
 * добавления (сначала новые сверху).
 */
export function useActiveItems(): ActiveItem[] {
    const items = useLiveQuery(
        () => db.activeItems.orderBy("addedAt").reverse().toArray(),
        [],
    );
    return items ?? [];
}

export interface ShoppingListApi {
    items: ActiveItem[];
    addItem: (rawName: string, categoryOverride?: CategoryId) => Promise<void>;
    removeItem: (id: number) => Promise<void>;
    toggleItem: (id: number, isChecked: boolean) => Promise<void>;
    clearAll: () => Promise<void>;
}

/**
 * Хук управления текущим списком покупок: добавление, удаление, отметка.
 *
 * Категория определяется автоматически: сначала из истории покупок
 * (`productStats`), затем из встроенного словаря.
 */
export function useShoppingList(): ShoppingListApi {
    const items = useActiveItems();

    const addItem = async (rawName: string, categoryOverride?: CategoryId) => {
        const name = prettifyName(rawName);
        const normalizedName = normalizeName(rawName);
        if (!normalizedName) return;

        const existing = await db.activeItems
            .where("normalizedName")
            .equals(normalizedName)
            .first();

        if (existing) {
            // Товар уже в списке: если он был куплен — снимаем отметку.
            if (existing.isChecked && existing.id !== undefined) {
                await db.activeItems.update(existing.id, { isChecked: false });
            }
            return;
        }

        const stat = await db.productStats.get(normalizedName);
        const category =
            categoryOverride ??
            stat?.category ??
            detectCategory(normalizedName);

        await db.activeItems.add({
            name,
            normalizedName,
            category,
            isChecked: false,
            addedAt: Date.now(),
        });
    };

    const removeItem = async (id: number) => {
        await db.activeItems.delete(id);
    };

    const toggleItem = async (id: number, isChecked: boolean) => {
        await db.activeItems.update(id, { isChecked });
    };

    const clearAll = async () => {
        await db.activeItems.clear();
    };

    return { items, addItem, removeItem, toggleItem, clearAll };
}
