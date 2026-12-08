import { useState, type FormEvent } from "react";
import { Button, Input } from "@/shared/ui";
import "./shopping-list.css";

interface AddItemFormProps {
    /** Колбэк добавления товара по введённому названию. */
    onAdd: (name: string) => void | Promise<void>;
    /** Автофокус на поле (для десктопа). */
    autoFocus?: boolean;
}

/**
 * Строка быстрого ввода товара с поддержкой Enter и кнопки «+».
 */
export function AddItemForm({ onAdd, autoFocus = false }: AddItemFormProps) {
    const [value, setValue] = useState("");

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const trimmed = value.trim();
        if (!trimmed) return;
        await onAdd(trimmed);
        setValue("");
    };

    return (
        <form onSubmit={handleSubmit} className="add-form">
            <Input
                value={value}
                onChange={(event) => setValue(event.target.value)}
                placeholder="Добавить товар…"
                enterKeyHint="done"
                autoComplete="off"
                autoFocus={autoFocus}
                aria-label="Название товара"
            />
            <Button
                type="submit"
                size="md"
                className="add-form__submit"
                aria-label="Добавить товар"
                disabled={value.trim().length === 0}
            >
                +
            </Button>
        </form>
    );
}
