import type { ReactNode } from "react";
import type { ActiveItem } from "@/shared/lib/types";
import { groupByCategory } from "./groupByCategory";
import { ShoppingListItem } from "./ShoppingListItem";
import "./shopping-list.css";

interface ShoppingListProps {
    items: ActiveItem[];
    /** Переключение статуса покупки. */
    onToggle: (id: number, isChecked: boolean) => void;
    /** Удаление позиции. */
    onRemove?: (id: number) => void;
    /** Изменение количества единиц товара. */
    onQuantityChange?: (id: number, quantity: number) => void;
    /** Уводить купленные позиции вниз отдела (режим «В магазине»). */
    checkedToBottom?: boolean;
    /** Компактный вид строк. */
    compact?: boolean;
    /** Что показать, если список пуст. */
    emptyState?: ReactNode;
}

/**
 * Список покупок, автоматически сгруппированный по отделам магазина.
 */
export function ShoppingList({
    items,
    onToggle,
    onRemove,
    onQuantityChange,
    checkedToBottom = false,
    compact = false,
    emptyState,
}: ShoppingListProps) {
    const groups = groupByCategory(items, checkedToBottom);

    if (groups.length === 0) {
        return <>{emptyState ?? null}</>;
    }

    return (
        <div className="list">
            {groups.map((group) => (
                <section key={group.category}>
                    <h3 className="list__section-title">{group.label}</h3>
                    <div className="list__group">
                        {group.items.map((item) => (
                            <ShoppingListItem
                                key={item.id}
                                item={item}
                                onToggle={onToggle}
                                onRemove={onRemove}
                                onQuantityChange={onQuantityChange}
                                compact={compact}
                            />
                        ))}
                    </div>
                </section>
            ))}
        </div>
    );
}
