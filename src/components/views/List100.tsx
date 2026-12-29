import { list100 } from "../../content/list100";
import styles from "./Gen.module.css";
import local from "./List100.module.css";

const symbol = (done: number) => (done >= 1 ? "✓" : done > 0 ? "◐" : "✗");
const label = (done: number) =>
    done >= 1 ? "done" : done > 0 ? "in progress" : "not yet";

export function List100() {
    return (
        <section>
            <h2 className={styles.heading}>List 100</h2>
            <p className={`${styles.text} ${styles.dim}`}>
                Things I want to do before I die. Progress: {}
            </p>
            <ol className={local.list}>
                {list100.map((item, i) => (
                    <li key={item.text}>
                        <span className={styles.dim}>
                            {String(i + 1).padStart(2, "0")}
                        </span>
                        <span
                            className={item.done >= 1 ? local.done : local.todo}
                            role="img"
                            aria-label={label(item.done)}
                        >
                            {symbol(item.done)}
                        </span>
                        <span>{item.text}</span>
                    </li>
                ))}
            </ol>
        </section>
    );
}
