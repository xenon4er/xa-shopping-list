import type { ButtonHTMLAttributes, ReactNode } from "react";
import "./Button.css";

type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";
type ButtonSize = "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: ButtonVariant;
    size?: ButtonSize;
    /** Растянуть кнопку на всю ширину. */
    fullWidth?: boolean;
    children: ReactNode;
}

/**
 * Базовая кнопка приложения. Крупные размеры рассчитаны на работу одной рукой.
 */
export function Button({
    variant = "primary",
    size = "md",
    fullWidth = false,
    className = "",
    children,
    ...rest
}: ButtonProps) {
    return (
        <button
            type="button"
            className={[
                "btn",
                `btn--${variant}`,
                `btn--${size}`,
                fullWidth ? "btn--full" : "",
                className,
            ]
                .filter(Boolean)
                .join(" ")}
            {...rest}
        >
            {children}
        </button>
    );
}
