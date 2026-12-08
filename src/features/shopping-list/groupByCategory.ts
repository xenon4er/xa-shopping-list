import { CATEGORIES } from "@/shared/lib/categories";
import type { ActiveItem, CategoryId } from "@/shared/lib/types";

/** Сгруппированные по отделам позиции для отображения на экране. */
export interface CategoryGroup {
    category: CategoryId;
    label: string;
    order: number;
    items: ActiveItem[];
}

/**
 * Группирует позиции списка по отделам магазина в порядке обхода.
 *
 * @param items             позиции текущего списка;
 * @param checkedToBottom   если true, купленные позиции уходят вниз своего отдела
 *                          (используется в режиме «В магазине»).
 */
export function groupByCategory(
    items: ActiveItem[],
    checkedToBottom = false,
): CategoryGroup[] {
    const buckets = new Map<CategoryId, ActiveItem[]>();

    for (const item of items) {
        const bucket = buckets.get(item.category);
        if (bucket) {
            bucket.push(item);
        } else {
            buckets.set(item.category, [item]);
        }
    }

    return CATEGORIES.map((meta) => {
        const groupItems = buckets.get(meta.id) ?? [];
        const sorted = checkedToBottom
            ? [...groupItems].sort(
                  (a, b) =>
                      Number(a.isChecked) - Number(b.isChecked) ||
                      a.addedAt - b.addedAt,
              )
            : groupItems;

        return {
            category: meta.id,
            label: meta.label,
            order: meta.order,
            items: sorted,
        };
    })
        .filter((group) => group.items.length > 0)
        .sort((a, b) => a.order - b.order);
}
