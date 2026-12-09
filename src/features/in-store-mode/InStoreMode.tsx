import { ShoppingList, useShoppingList } from "@/features/shopping-list";
import { Button, ProgressBar } from "@/shared/ui";
import { useFinishShopping } from "./useFinishShopping";
import { useWakeLock } from "./useWakeLock";
import "./in-store-mode.css";

interface InStoreModeProps {
    /** Возврат к редактированию списка. */
    onExit: () => void;
}

/**
 * Компактный режим «В магазине».
 *
 * Полностью скрывает ввод и подсказки, оставляя только список по отделам,
 * крупные чекбоксы, прогресс и кнопку завершения похода. Экран не гаснет
 * благодаря Screen Wake Lock API.
 */
export function InStoreMode({ onExit }: InStoreModeProps) {
    const { items, toggleItem, setQuantity } = useShoppingList();
    const finishShopping = useFinishShopping();

    // Пока открыт режим — блокируем засыпание экрана.
    useWakeLock(true);

    const done = items.filter((item) => item.isChecked).length;
    const total = items.length;

    const handleFinish = async () => {
        await finishShopping();
        onExit();
    };

    return (
        <div className="in-store">
            <header className="in-store__header">
                <div className="in-store__header-inner">
                    <Button
                        variant="ghost"
                        size="md"
                        onClick={onExit}
                        className="in-store__edit-btn"
                    >
                        ← Редактировать
                    </Button>
                    <div className="in-store__progress">
                        <ProgressBar done={done} total={total} />
                    </div>
                </div>
            </header>

            <main className="in-store__main">
                <ShoppingList
                    items={items}
                    onToggle={toggleItem}
                    onQuantityChange={setQuantity}
                    checkedToBottom
                    compact
                    emptyState={
                        <p className="in-store__empty">
                            Список пуст. Вернитесь и добавьте товары.
                        </p>
                    }
                />
            </main>

            <footer className="in-store__footer">
                <Button
                    size="lg"
                    fullWidth
                    onClick={handleFinish}
                    disabled={done === 0}
                >
                    Завершить покупки ({done})
                </Button>
            </footer>
        </div>
    );
}
