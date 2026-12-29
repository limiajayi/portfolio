import { Whoami } from "../Hero/Whoami";
import { About } from "../views/About";
import styles from "./ArticleView.module.css";

export function ArticleView() {
    return (
        <article className={styles.article}>
            <Whoami />
            <About />
        </article>
    );
}
