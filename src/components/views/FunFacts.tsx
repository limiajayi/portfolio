import { funFacts } from "../../content/fun";
import styles from "./Gen.module.css";

export function FunFacts() {
    return (
        <section>
            <h2 className={styles.heading}>Fun facts</h2>
            <ul className={styles.bullets}>
                {funFacts.map((f) => (
                    <li key={f}>{f}</li>
                ))}
            </ul>
        </section>
    );
}
