import type { InputHTMLAttributes } from "react";
import "./Input.css";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
    /** Дополнительные классы обёртки. */
    wrapperClassName?: string;
}

/**
 * Текстовое поле ввода с крупной высотой под мобильный ввод.
 */
export function Input({
    className = "",
    wrapperClassName = "",
    ...rest
}: InputProps) {
    return (
        <div
            className={["input-wrapper", wrapperClassName]
                .filter(Boolean)
                .join(" ")}
        >
            <input
                className={["input", className].filter(Boolean).join(" ")}
                {...rest}
            />
        </div>
    );
}
