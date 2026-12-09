/**
 * Общие типы предметной области приложения «Умный список покупок».
 */

/** Идентификаторы отделов магазина. */
export type CategoryId =
    | "produce"
    | "dairy"
    | "grocery"
    | "meat"
    | "household"
    | "other";

/** Метаданные отдела: подпись и порядок вывода на экране. */
export interface CategoryMeta {
    id: CategoryId;
    label: string;
    /** Порядок обхода отделов в магазине (по возрастанию). */
    order: number;
}

/** Текущий список покупок (таблица `activeItems`). */
export interface ActiveItem {
    /** Уникальный автоинкрементный ключ. */
    id?: number;
    /** Отображаемое название товара (как ввёл пользователь). */
    name: string;
    /** Нормализованное имя для сопоставления и поиска связок. */
    normalizedName: string;
    /** Отдел магазина. */
    category: CategoryId;
    /** Статус покупки. */
    isChecked: boolean;
    /** Временная метка добавления. */
    addedAt: number;
    /** Количество единиц товара. По умолчанию 1. */
    quantity?: number;
}

/** Статистика по товару для блока «Часто берёте» (таблица `productStats`). */
export interface ProductStat {
    /** Первичный ключ — нормализованное имя товара. */
    normalizedName: string;
    /** Последнее «красивое» отображаемое название. */
    displayName: string;
    /** Счётчик покупок товара. */
    buyCount: number;
    /** Дата последней покупки (задел для напоминаний «пора купить»). */
    lastBoughtAt: number;
    /** Запомненный отдел магазина. */
    category: CategoryId;
}

/** История корзин для блока «С этим товаром покупают» (таблица `purchaseHistory`). */
export interface PurchaseHistoryEntry {
    /** Уникальный ключ. */
    id?: number;
    /** Дата завершения похода в магазин. */
    date: number;
    /** Массив нормализованных имён всех купленных за поход товаров. */
    items: string[];
}

/** Товар из стартового словаря. */
export interface SeedProduct {
    /** Отображаемое название. */
    name: string;
    /** Нормализованное имя. */
    normalizedName: string;
    /** Отдел магазина. */
    category: CategoryId;
}
