import type { TabId } from "../../terminal/tabs";
import { Whoami } from "../Hero/Whoami";
import { About } from "./About";
import { Experience } from "./Experience";

export function TabView({ id }: { id: TabId }) {
    switch (id) {
        case "about":
            return <About />;
        case "whoami":
            return <Whoami />;
        case "experience":
            return <Experience />;
    }
}
