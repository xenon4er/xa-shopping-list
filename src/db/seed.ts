import { normalizeName } from "@/shared/lib/normalize";
import type { CategoryId, SeedProduct } from "@/shared/lib/types";

/**
 * Стартовый словарь отделов магазина.
 * Используется для автоматического определения категории товара по названию.
 */

interface RawSeedProduct {
    name: string;
    category: CategoryId;
}

const RAW_SEED_PRODUCTS: RawSeedProduct[] = [
    // Овощи и фрукты
    { name: "Картофель", category: "produce" },
    { name: "Морковь", category: "produce" },
    { name: "Лук", category: "produce" },
    { name: "Помидоры", category: "produce" },
    { name: "Огурцы", category: "produce" },
    { name: "Капуста", category: "produce" },
    { name: "Яблоки", category: "produce" },
    { name: "Бананы", category: "produce" },
    { name: "Апельсины", category: "produce" },
    { name: "Лимоны", category: "produce" },
    { name: "Виноград", category: "produce" },
    { name: "Свекла", category: "produce" },
    { name: "Перец болгарский", category: "produce" },
    { name: "Зелень", category: "produce" },
    { name: "Чеснок", category: "produce" },

    // Молочное
    { name: "Молоко", category: "dairy" },
    { name: "Кефир", category: "dairy" },
    { name: "Йогурт", category: "dairy" },
    { name: "Сметана", category: "dairy" },
    { name: "Творог", category: "dairy" },
    { name: "Сыр", category: "dairy" },
    { name: "Масло сливочное", category: "dairy" },
    { name: "Ряженка", category: "dairy" },
    { name: "Сливки", category: "dairy" },
    { name: "Яйца", category: "dairy" },

    // Бакалея
    { name: "Хлеб", category: "grocery" },
    { name: "Макароны", category: "grocery" },
    { name: "Рис", category: "grocery" },
    { name: "Гречка", category: "grocery" },
    { name: "Мука", category: "grocery" },
    { name: "Сахар", category: "grocery" },
    { name: "Соль", category: "grocery" },
    { name: "Масло растительное", category: "grocery" },
    { name: "Чай", category: "grocery" },
    { name: "Кофе", category: "grocery" },
    { name: "Печенье", category: "grocery" },
    { name: "Конфеты", category: "grocery" },
    { name: "Овсянка", category: "grocery" },
    { name: "Тушенка", category: "grocery" },
    { name: "Сгущенка", category: "grocery" },

    // Мясо и рыба
    { name: "Курица", category: "meat" },
    { name: "Свинина", category: "meat" },
    { name: "Говядина", category: "meat" },
    { name: "Фарш", category: "meat" },
    { name: "Колбаса", category: "meat" },
    { name: "Сосиски", category: "meat" },
    { name: "Рыба", category: "meat" },
    { name: "Сельдь", category: "meat" },
    { name: "Креветки", category: "meat" },

    // Бытовая химия
    { name: "Порошок стиральный", category: "household" },
    { name: "Средство для посуды", category: "household" },
    { name: "Мыло", category: "household" },
    { name: "Шампунь", category: "household" },
    { name: "Зубная паста", category: "household" },
    { name: "Бумага туалетная", category: "household" },
    { name: "Салфетки", category: "household" },
    { name: "Мешки для мусора", category: "household" },
    { name: "Губки для посуды", category: "household" },
];

/** Стартовый словарь товаров с нормализованными именами. */
export const SEED_PRODUCTS: SeedProduct[] = RAW_SEED_PRODUCTS.map(
    (product) => ({
        name: product.name,
        normalizedName: normalizeName(product.name),
        category: product.category,
    }),
);

/** Быстрый поиск категории по точному нормализованному имени. */
export const SEED_CATEGORY_MAP: Record<string, CategoryId> =
    SEED_PRODUCTS.reduce(
        (map, product) => {
            map[product.normalizedName] = product.category;
            return map;
        },
        {} as Record<string, CategoryId>,
    );
