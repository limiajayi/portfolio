import { skills } from "../../content/skills";
import styles from "./Gen.module.css";

export function Skills() {
    return (
        <section>
            <h2 className={styles.heading}>Skills</h2>
            <p className={`${styles.text} ${styles.dim}`}>{skills.intro}</p>
            <ul className={styles.bullets}>
                {skills.items.map((s) => (
                    <li key={s}>{s}</li>
                ))}
            </ul>
        </section>
    );
}
