import { experience } from "../../content/experience";
import styles from "./Gen.module.css";

export function Experience() {
    return (
        <section>
            <h2 className={styles.heading}>Experience</h2>
            {experience.map((role) => (
                <div key={`${role.org}-${role.title}`} className={styles.row}>
                    <strong>{role.title}</strong>
                    <br />
                    <span className={styles.dim}>
                        {role.org} · {role.period}
                    </span>
                </div>
            ))}
        </section>
    );
}
