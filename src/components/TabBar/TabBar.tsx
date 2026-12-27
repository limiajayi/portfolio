import { TAB_LABELS, type TabId } from "../../terminal/tabs";
// @ts-expect-error CSS modules are loaded by the bundler; their types may not be configured.
import styles from "./TabBar.module.css";

interface TabBarProps {
    open: TabId[];
    active: TabId | null;
    onSelect: (id: TabId) => void;
    onClose: (id: TabId) => void;
}

export function TabBar({ open, active, onSelect, onClose }: TabBarProps) {
    return (
        <nav className={styles.tabs} aria-label="Open tabs">
            <span className={styles.labs}>Tabs:</span>
            {open.map((id, i) => (
                <span
                    key={id}
                    className={
                        id === active
                            ? `${styles.tab} ${styles.on}`
                            : styles.tab
                    }
                >
                    <button
                        type="button"
                        aria-current={id === active ? "true" : undefined}
                        onClick={() => onSelect(id)}
                    >
                        {i + 1} {TAB_LABELS[id]}
                    </button>
                    <button
                        type="button"
                        className={styles.close}
                        aria-label={`Close ${TAB_LABELS[id]}`}
                        onClick={() => onClose(id)}
                    >
                        X
                    </button>
                </span>
            ))}
        </nav>
    );
}
