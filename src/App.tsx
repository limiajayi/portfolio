import { useReducer, useState } from "react";
import { CommandPrompt } from "./terminal/CommandPrompt";
import { COMMANDS } from "./terminal/commands";
import { initialTabs, isTabId, tabsReducer } from "./terminal/tabs";

function App() {
    const [tabs, dispatch] = useReducer(tabsReducer, initialTabs);
    const [lastRun, setLastRun] = useState("");

    function handleRun(target: string) {
        setLastRun(target);
        if (isTabId(target)) dispatch({ type: "open", id: target });
        else if (target === "close" && tabs.active)
            dispatch({ type: "close", id: tabs.active });
        else if (target === "closeall") dispatch({ type: "closeAll" });
        else if (target === "reset") dispatch({ type: "reset" });
        // article / terminal views come later
    }

    return (
        <div className="main">
            <div>open tabs: {tabs.open.join(", ") || "(none)"}</div>
            <div>active: {tabs.active ?? "(none)"}</div>
            <div>last command: {lastRun || "(none)"}</div>
            <CommandPrompt commands={COMMANDS} onRun={handleRun} />
            <div className="fineprint">Built and Designed by Temi Ajayi.</div>
        </div>
    );
}

export default App;
