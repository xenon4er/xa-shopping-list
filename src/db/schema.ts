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

        // Пример будущей миграции (задел под Post-MVP):
        // this.version(2).stores({ ... }).upgrade(async (tx) => { ... });
    }
}

/** Единственный экземпляр БД на всё приложение. */
export const db = new ShoppingListDB();
