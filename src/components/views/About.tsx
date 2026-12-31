import { about } from "../../content/about";
import styles from "./Gen.module.css";

export function About() {
    return (
        <section>
            <h2 className={styles.heading}>{about.heading}</h2>
            {about.paragraphs.map((p) => (
                <p key={p} className={styles.text}>
                    {p}
                </p>
            ))}
        </section>
    );
}
