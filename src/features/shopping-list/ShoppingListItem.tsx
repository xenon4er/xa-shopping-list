import { Checkbox } from "@/shared/ui";
import type { ActiveItem } from "@/shared/lib/types";
import "./shopping-list.css";

interface ShoppingListItemProps {
    item: ActiveItem;
    /** Переключение статуса покупки. */
    onToggle: (id: number, isChecked: boolean) => void;
    /** Удаление позиции (в основном режиме). */
    onRemove?: (id: number) => void;
    /** Компактный вид для режима «В магазине». */
    compact?: boolean;
}

/**
 * Строка товара с крупным квадратным чекбоксом.
 * Купленные позиции зачёркиваются и приглушаются.
 */
export function ShoppingListItem({
    item,
    onToggle,
    onRemove,
    compact = false,
}: ShoppingListItemProps) {
    const handleToggle = (checked: boolean) => {
        if (item.id !== undefined) onToggle(item.id, checked);
    };

    return (
        <div
            className={["item", compact ? "item--compact" : ""]
                .filter(Boolean)
                .join(" ")}
        >
            <Checkbox
                checked={item.isChecked}
                onChange={handleToggle}
                label={item.name}
            />
            <span
                className={[
                    "item__text",
                    item.isChecked ? "item__text--checked" : "",
                ]
                    .filter(Boolean)
                    .join(" ")}
            >
                {item.name}
            </span>
            {onRemove ? (
                <button
                    type="button"
                    onClick={() => item.id !== undefined && onRemove(item.id)}
                    aria-label={`Удалить «${item.name}»`}
                    className="item__remove"
                >
                    <svg
                        viewBox="0 0 24 24"
                        className="item__remove-icon"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2}
                        strokeLinecap="round"
                        aria-hidden="true"
                    >
                        <path d="M6 6l12 12M18 6L6 18" />
                    </svg>
                </button>
            ) : null}
        </div>
    );
}
