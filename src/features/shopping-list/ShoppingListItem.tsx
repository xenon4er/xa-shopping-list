import { Checkbox } from "@/shared/ui";
import type { ActiveItem } from "@/shared/lib/types";
import "./shopping-list.css";

interface ShoppingListItemProps {
    item: ActiveItem;
    /** Переключение статуса покупки. */
    onToggle: (id: number, isChecked: boolean) => void;
    /** Удаление позиции (в основном режиме). */
    onRemove?: (id: number) => void;
    /** Изменение количества единиц товара. */
    onQuantityChange?: (id: number, quantity: number) => void;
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
    onQuantityChange,
    compact = false,
}: ShoppingListItemProps) {
    const itemId = item.id;
    const quantity = item.quantity ?? 1;

    const handleToggle = (checked: boolean) => {
        if (itemId !== undefined) onToggle(itemId, checked);
    };

    const handleQuantity = (next: number) => {
        if (itemId !== undefined && onQuantityChange) {
            onQuantityChange(itemId, next);
        }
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
            {onQuantityChange && itemId !== undefined ? (
                <div className="item__qty">
                    <button
                        type="button"
                        onClick={() => handleQuantity(quantity - 1)}
                        disabled={quantity <= 1}
                        aria-label={`Уменьшить количество «${item.name}»`}
                        className="item__qty-btn"
                    >
                        −
                    </button>
                    <span className="item__qty-value" aria-live="polite">
                        {quantity}
                    </span>
                    <button
                        type="button"
                        onClick={() => handleQuantity(quantity + 1)}
                        aria-label={`Увеличить количество «${item.name}»`}
                        className="item__qty-btn"
                    >
                        +
                    </button>
                </div>
            ) : null}
            {onRemove ? (
                <button
                    type="button"
                    onClick={() => itemId !== undefined && onRemove(itemId)}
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
