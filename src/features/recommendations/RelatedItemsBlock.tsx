import { Chip } from "@/shared/ui";
import type { CategoryId } from "@/shared/lib/types";
import type { RelatedSuggestion } from "./useRelatedItems";
import "./recommendations.css";

interface RelatedItemsBlockProps {
    /** Сопутствующие товары, найденные по истории корзин. */
    items: RelatedSuggestion[];
    /** Добавление товара в список в один тап. */
    onSelect: (name: string, category?: CategoryId) => void;
}

/**
 * Блок «С этим товаром покупают»: динамические чипсы на основе анализа
 * текущего списка и истории покупок.
 */
export function RelatedItemsBlock({ items, onSelect }: RelatedItemsBlockProps) {
    if (items.length === 0) return null;

    return (
        <section>
            <h2 className="rec-block__title">С этим товаром покупают</h2>
            <div className="rec-block__chips">
                {items.map((suggestion) => (
                    <Chip
                        key={suggestion.normalizedName}
                        label={suggestion.displayName}
                        prefix="+"
                        onClick={() =>
                            onSelect(
                                suggestion.displayName,
                                suggestion.category ?? undefined,
                            )
                        }
                    />
                ))}
            </div>
        </section>
    );
}
