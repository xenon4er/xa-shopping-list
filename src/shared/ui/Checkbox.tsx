import "./Checkbox.css";

interface CheckboxProps {
    /** Текущее состояние. */
    checked: boolean;
    /** Колбэк изменения состояния. */
    onChange: (checked: boolean) => void;
    /** Подпись для доступности (aria-label). */
    label?: string;
    /** Дополнительные классы. */
    className?: string;
}

/**
 * Крупный квадратный чекбокс с галочкой.
 * Оптимизирован под нажатие большим пальцем одной руки.
 */
export function Checkbox({
    checked,
    onChange,
    label,
    className = "",
}: CheckboxProps) {
    return (
        <button
            type="button"
            role="checkbox"
            aria-checked={checked}
            aria-label={label}
            onClick={() => onChange(!checked)}
            className={[
                "checkbox",
                checked ? "checkbox--checked" : "",
                className,
            ]
                .filter(Boolean)
                .join(" ")}
        >
            <svg
                viewBox="0 0 24 24"
                className="checkbox__icon"
                fill="none"
                stroke="currentColor"
                strokeWidth={3}
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
            >
                <path d="M5 13l4 4L19 7" />
            </svg>
        </button>
    );
}
