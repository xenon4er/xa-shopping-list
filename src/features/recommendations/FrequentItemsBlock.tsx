import { Chip } from "@/shared/ui";
import type { CategoryId, ProductStat } from "@/shared/lib/types";
import "./recommendations.css";

interface FrequentItemsBlockProps {
    /** Товары «Часто берёте» (уже отфильтрованные от текущего списка). */
    items: ProductStat[];
    /** Добавление товара в список в один тап. */
    onSelect: (name: string, category: CategoryId) => void;
}

/**
 * Блок «Часто берёте»: развёрнутый набор интерактивных чипсов.
 */
export function FrequentItemsBlock({
    items,
    onSelect,
}: FrequentItemsBlockProps) {
    if (items.length === 0) return null;

    return (
        <section>
            <h2 className="rec-block__title">Часто берёте</h2>
            <div className="rec-block__chips">
                {items.map((stat) => (
                    <Chip
                        key={stat.normalizedName}
                        label={stat.displayName}
                        prefix="+"
                        onClick={() =>
                            onSelect(stat.displayName, stat.category)
                        }
                    />
                ))}
            </div>
        </section>
    );
}
