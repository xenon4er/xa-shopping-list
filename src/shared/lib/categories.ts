import { SEED_CATEGORY_MAP } from "@/db/seed";
import type { CategoryId, CategoryMeta } from "./types";

/**
 * Справочник отделов магазина с порядком обхода (важно для группировки списка
 * и режима «В магазине»).
 */
export const CATEGORIES: CategoryMeta[] = [
    { id: "produce", label: "Овощи и фрукты", order: 1 },
    { id: "dairy", label: "Молочное", order: 2 },
    { id: "grocery", label: "Бакалея", order: 3 },
    { id: "meat", label: "Мясо и рыба", order: 4 },
    { id: "household", label: "Бытовая химия", order: 5 },
    { id: "other", label: "Другое", order: 6 },
];

const CATEGORY_BY_ID: Record<CategoryId, CategoryMeta> = CATEGORIES.reduce(
    (map, category) => {
        map[category.id] = category;
        return map;
    },
    {} as Record<CategoryId, CategoryMeta>,
);

/** Возвращает метаданные отдела по идентификатору. */
export function getCategoryMeta(id: CategoryId): CategoryMeta {
    return CATEGORY_BY_ID[id] ?? CATEGORY_BY_ID.other;
}

/** Возвращает подпись отдела по идентификатору. */
export function getCategoryLabel(id: CategoryId): string {
    return getCategoryMeta(id).label;
}

/**
 * Ключевые слова для определения отдела по вхождению подстроки.
 * Проверяются по порядку — более специфичные фразы идут раньше.
 */
const CATEGORY_KEYWORDS: Array<{ keyword: string; category: CategoryId }> = [
    { keyword: "молок", category: "dairy" },
    { keyword: "кефир", category: "dairy" },
    { keyword: "йогурт", category: "dairy" },
    { keyword: "сметан", category: "dairy" },
    { keyword: "творог", category: "dairy" },
    { keyword: "сыр", category: "dairy" },
    { keyword: "ряженк", category: "dairy" },
    { keyword: "сливк", category: "dairy" },
    { keyword: "яйц", category: "dairy" },
    { keyword: "масло сливочн", category: "dairy" },

    { keyword: "хлеб", category: "grocery" },
    { keyword: "батон", category: "grocery" },
    { keyword: "макарон", category: "grocery" },
    { keyword: "рис", category: "grocery" },
    { keyword: "греч", category: "grocery" },
    { keyword: "мук", category: "grocery" },
    { keyword: "сахар", category: "grocery" },
    { keyword: "соль", category: "grocery" },
    { keyword: "масло растит", category: "grocery" },
    { keyword: "чай", category: "grocery" },
    { keyword: "кофе", category: "grocery" },
    { keyword: "печень", category: "grocery" },
    { keyword: "конфет", category: "grocery" },
    { keyword: "овсян", category: "grocery" },
    { keyword: "крупа", category: "grocery" },

    { keyword: "куриц", category: "meat" },
    { keyword: "свинин", category: "meat" },
    { keyword: "говядин", category: "meat" },
    { keyword: "фарш", category: "meat" },
    { keyword: "колбас", category: "meat" },
    { keyword: "сосиск", category: "meat" },
    { keyword: "рыб", category: "meat" },
    { keyword: "сельд", category: "meat" },
    { keyword: "креветк", category: "meat" },
    { keyword: "мяс", category: "meat" },

    { keyword: "порошок", category: "household" },
    { keyword: "мыло", category: "household" },
    { keyword: "шампун", category: "household" },
    { keyword: "зубн", category: "household" },
    { keyword: "бумага туалетн", category: "household" },
    { keyword: "салфетк", category: "household" },
    { keyword: "мешк", category: "household" },
    { keyword: "губк", category: "household" },
    { keyword: "средство", category: "household" },

    { keyword: "картоф", category: "produce" },
    { keyword: "морков", category: "produce" },
    { keyword: "лук", category: "produce" },
    { keyword: "помидор", category: "produce" },
    { keyword: "огурц", category: "produce" },
    { keyword: "капуст", category: "produce" },
    { keyword: "яблок", category: "produce" },
    { keyword: "банан", category: "produce" },
    { keyword: "апельсин", category: "produce" },
    { keyword: "лимон", category: "produce" },
    { keyword: "виноград", category: "produce" },
    { keyword: "свекл", category: "produce" },
    { keyword: "перец", category: "produce" },
    { keyword: "зелен", category: "produce" },
    { keyword: "чеснок", category: "produce" },
    { keyword: "фрукт", category: "produce" },
    { keyword: "овощ", category: "produce" },
];

/**
 * Определяет отдел магазина по нормализованному названию товара.
 * Порядок: точное совпадение со словарём -> совпадение по ключевым словам ->
 * отдел «Другое».
 */
export function detectCategory(normalizedName: string): CategoryId {
    if (!normalizedName) return "other";

    const exact = SEED_CATEGORY_MAP[normalizedName];
    if (exact) return exact;

    for (const { keyword, category } of CATEGORY_KEYWORDS) {
        if (normalizedName.includes(keyword)) return category;
    }

    return "other";
}
