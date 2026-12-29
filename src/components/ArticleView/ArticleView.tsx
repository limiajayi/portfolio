import { Whoami } from "../Hero/Whoami";
import { About } from "../views/About";
import { Experience } from "../views/Experience";
import styles from "./ArticleView.module.css";

export function ArticleView() {
    return (
        <article className={styles.article}>
            <Whoami />
            <About />
            <Experience />
            {/* <Projects mode="list" />
            <Skills />
            <FunFacts />
            // Mars terrain goes here
            <Contact /> */}
        </article>
    );
}
