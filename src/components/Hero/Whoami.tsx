import { chooseBlurb, whoami } from "../../content/whoami";
import styles from "./Whoami.module.css";

export function Whoami() {
    return (
        <section className={styles.hero}>
            <div className={styles.frame}>
                <img src={whoami.photo} alt="Temi" width={200} height={200} />
                <i />
                <i />
                <i />
                <i />
            </div>
            <div className={styles.text}>
                <h1>
                    {whoami.greeting} <b>{whoami.name}</b>{" "}
                    <span className={styles.caret} aria-hidden="true"></span>
                </h1>
                <p>{chooseBlurb()}</p>
            </div>
        </section>
    );
}
