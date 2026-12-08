import "./Chip.css";

interface ChipProps {
    /** Текст на чипсе. */
    label: string;
    /** Обработчик нажатия. */
    onClick?: () => void;
    /** Иконка-префикс (например, «+» для добавления). */
    prefix?: string;
    /** Дополнительные классы. */
    className?: string;
    /** Заголовок для доступности. */
    title?: string;
}

/**
 * Интерактивный тег-чипс для умных подсказок.
 * Добавление товара в список происходит в один тап.
 */
export function Chip({
    label,
    onClick,
    prefix,
    className = "",
    title,
}: ChipProps) {
    return (
        <button
            type="button"
            onClick={onClick}
            title={title ?? label}
            className={["chip", className].filter(Boolean).join(" ")}
        >
            {prefix ? (
                <span className="chip__prefix" aria-hidden="true">
                    {prefix}
                </span>
            ) : null}
            <span className="chip__label">{label}</span>
        </button>
    );
}
