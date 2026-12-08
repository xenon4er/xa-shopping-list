import "./ProgressBar.css";

interface ProgressBarProps {
    /** Куплено позиций. */
    done: number;
    /** Всего позиций. */
    total: number;
    /** Дополнительные классы. */
    className?: string;
}

/**
 * Тонкая панель прогресса покупок «Куплено: X из Y».
 */
export function ProgressBar({ done, total, className = "" }: ProgressBarProps) {
    const safeTotal = Math.max(total, 1);
    const percent = Math.min(100, Math.round((done / safeTotal) * 100));

    return (
        <div className={["progress", className].filter(Boolean).join(" ")}>
            <div className="progress__head">
                <span>
                    Куплено: {done} из {total}
                </span>
                <span>{percent}%</span>
            </div>
            <div className="progress__track">
                <div
                    className="progress__fill"
                    style={{ width: `${percent}%` }}
                />
            </div>
        </div>
    );
}
