import { contact } from "../../content/contact";
import styles from "./Gen.module.css";

export function Contact() {
    return (
        <section>
            <h2 className={styles.heading}>Contacts</h2>
            <p className={styles.text}>{contact.intro}</p>
            {contact.links.map((l) => (
                <span key={l.label}>
                    {"[ "}
                    <a
                        rel="noreferrer"
                        href={l.url}
                        className={styles.link}
                        target={l.url.startsWith("http") ? "_blank" : undefined}
                    >
                        {l.label}
                    </a>
                    {" ]"}
                </span>
            ))}
        </section>
    );
}
