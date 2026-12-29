import type { TabId } from "../../terminal/tabs";
import { Whoami } from "../Hero/Whoami";
import { About } from "./About";
import { Contact } from "./Contact";
import { Experience } from "./Experience";
import { FunFacts } from "./FunFacts";
import { Help } from "./Help";
import { List100 } from "./List100";
import { Skills } from "./Skills";

export function TabView({ id }: { id: TabId }) {
    switch (id) {
        case "about":
            return <About />;
        case "whoami":
            return <Whoami />;
        case "experience":
            return <Experience />;
        case "help":
            return <Help />;
        case "list100":
            return <List100 />;
        case "skills":
            return <Skills />;
        case "fun":
            return <FunFacts />;
        case "contact":
            return <Contact />;
    }
}
