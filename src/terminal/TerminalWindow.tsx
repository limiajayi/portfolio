import type { ReactNode } from "react";
// @ts-expect-error CSS modules are loaded by the bundler; their types may not be configured.
import styles from "./TerminalWindow.module.css";
import type { View } from "./useTerminal";

interface TerminalWindowProps {
    view: View;
    onViewChange: (view: View) => void;
    children: ReactNode;
}

export function TerminalWindow({
    view,
    onViewChange,
    children,
}: TerminalWindowProps) {
    return (
        <div className={styles.window}>
            <header className={styles.bar}>
                <span className={styles.dots} aria-hidden="true">
                    <span />
                    <span />
                    <span />
                </span>
                <span className={styles.title}>temi-ajayi ~ portfolio</span>
                <div className={styles.modes}>
                    <button
                        type="button"
                        aria-pressed={view === "terminal"}
                        onClick={() => onViewChange("terminal")}
                    >
                        &gt;_ Read in Terminal
                    </button>
                    <button
                        type="button"
                        aria-pressed={view === "article"}
                        onClick={() => onViewChange("article")}
                    >
                        ¶ Read as Article
                    </button>
                </div>
            </header>
            {children}
        </div>
    );
}
