import { useState } from "react";
import {
    AddItemForm,
    ShoppingList,
    useShoppingList,
} from "@/features/shopping-list";
import {
    FrequentItemsBlock,
    RelatedItemsBlock,
    useFrequentItems,
    useRelatedItems,
} from "@/features/recommendations";
import { InStoreMode } from "@/features/in-store-mode";
import { Button } from "@/shared/ui";
import "./App.css";

type Screen = "list" | "in-store";

/**
 * Корневой компонент. Переключает основной режим (составление списка дома)
 * и компактный режим «В магазине».
 */
export function App() {
    const { items, addItem, removeItem, toggleItem, setQuantity } =
        useShoppingList();
    const [screen, setScreen] = useState<Screen>("list");

    const normalizedInList = items.map((item) => item.normalizedName);

    const frequentItems = useFrequentItems(8, normalizedInList);
    const relatedItems = useRelatedItems(normalizedInList, 5);

    if (screen === "in-store") {
        return <InStoreMode onExit={() => setScreen("list")} />;
    }

    const done = items.filter((item) => item.isChecked).length;

    return (
        <div className="app">
            <header className="app__header">
                <div className="app__header-inner">
                    <div className="app__title-wrap">
                        <h1 className="app__title">Список покупок</h1>
                        <p className="app__subtitle">
                            Позиций: {items.length} · куплено: {done}
                        </p>
                    </div>
                    <Button
                        size="md"
                        className="app__header-btn"
                        onClick={() => setScreen("in-store")}
                    >
                        В магазине
                    </Button>
                </div>
            </header>

            <main className="app__main">
                <AddItemForm onAdd={(name) => addItem(name)} />

                <FrequentItemsBlock
                    items={frequentItems}
                    onSelect={(name, category) => addItem(name, category)}
                />

                <RelatedItemsBlock
                    items={relatedItems}
                    onSelect={(name, category) => addItem(name, category)}
                />

                <ShoppingList
                    items={items}
                    onToggle={toggleItem}
                    onRemove={removeItem}
                    onQuantityChange={setQuantity}
                    emptyState={
                        <p className="app__empty">
                            Список пуст. Добавьте первый товар или выберите из
                            подсказок выше.
                        </p>
                    }
                />
            </main>

            <div className="app__footer">
                <Button
                    size="lg"
                    fullWidth
                    onClick={() => setScreen("in-store")}
                >
                    В магазине ({done}/{items.length})
                </Button>
            </div>
        </div>
    );
}
