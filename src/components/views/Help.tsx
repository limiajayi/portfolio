import { COMMANDS } from "../../terminal/commands";
import styles from "./Gen.module.css";

export function Help() {
    return (
        <section>
            <h2 className={styles.heading}>Commands</h2>
            <p className={`${styles.text} ${styles.dim}`}>
                Type / to open the list. Each content opens its own tab.
            </p>
            {COMMANDS.map((c) => (
                <div key={c.name}>
                    <strong style={{ color: "var(--accent)" }}>
                        /{c.name}
                    </strong>{" "}
                    <span className={styles.dim}>{c.description}</span>
                </div>
            ))}
        </section>
    );
}
