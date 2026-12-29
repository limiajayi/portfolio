import type { TabId } from "../../terminal/tabs";
import { Whoami } from "../Hero/Whoami";
import { About } from "./About";
import { Contact } from "./Contact";
import { Experience } from "./Experience";
import { FunFacts } from "./FunFacts";
import { Help } from "./Help";
import { List100 } from "./List100";
import { Projects } from "./Projects";
import { Skills } from "./Skills";

export function TabView({ id }: { id: TabId }) {
    switch (id) {
        case "whoami":
            return <Whoami />;
        case "about":
            return <About />;
        case "experience":
            return <Experience />;
        case "projects":
            return <Projects />;
        case "skills":
            return <Skills />;
        case "fun":
            return <FunFacts />;
        case "list100":
            return <List100 />;
        case "contact":
            return <Contact />;
        case "help":
            return <Help />;
    }
}
