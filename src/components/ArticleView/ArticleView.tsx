import { Whoami } from "../Hero/Whoami";
import { About } from "../views/About";
import { Contact } from "../views/Contact";
import { Experience } from "../views/Experience";
import { FunFacts } from "../views/FunFacts";
import { Skills } from "../views/Skills";
import styles from "./ArticleView.module.css";

export function ArticleView() {
    return (
        <article className={styles.article}>
            <Whoami />
            <About />
            <Experience />
            <Skills />
            <FunFacts />
            <Contact />
            {/* <Projects mode="list" />
            // Mars terrain goes here
            */}
        </article>
    );
}
