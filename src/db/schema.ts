import Dexie, { type Table } from "dexie";
import type {
    ActiveItem,
    ProductStat,
    PurchaseHistoryEntry,
} from "@/shared/lib/types";

/**
 * Локальная база данных приложения (IndexedDB через Dexie.js).
 *
 * Таблицы:
 *  - `activeItems`      — текущий список покупок;
 *  - `productStats`     — статистика «часто покупаемое» (ключ — normalizedName);
 *  - `purchaseHistory`  — история корзин для «с этим товаром покупают».
 */
export class ShoppingListDB extends Dexie {
    activeItems!: Table<ActiveItem, number>;
    productStats!: Table<ProductStat, string>;
    purchaseHistory!: Table<PurchaseHistoryEntry, number>;

    constructor() {
        super("xa-shopping-list");

        // Версия 1 — базовая схема MVP.
        // Индексы подобраны под основные запросы приложения.
        this.version(1).stores({
            // Внимание: булевы значения (isChecked) нельзя индексировать в
            // IndexedDB, поэтому фильтрация по статусу выполняется в памяти.
            activeItems: "++id, normalizedName, category, addedAt",
            productStats: "normalizedName, buyCount, lastBoughtAt, category",
            purchaseHistory: "++id, date",
        });

        // Версия 2 — добавляем поле `quantity` (количество единиц товара).
        // Индексировать его не нужно: фильтрации по количеству нет.
        this.version(2)
            .stores({
                activeItems: "++id, normalizedName, category, addedAt",
                productStats:
                    "normalizedName, buyCount, lastBoughtAt, category",
                purchaseHistory: "++id, date",
            })
            .upgrade((tx) =>
                tx
                    .table("activeItems")
                    .toCollection()
                    .modify((item: { quantity?: number }) => {
                        if (item.quantity === undefined) item.quantity = 1;
                    }),
            );
    }
}

/** Единственный экземпляр БД на всё приложение. */
export const db = new ShoppingListDB();
