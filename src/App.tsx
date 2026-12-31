import styles from "./App.module.css";
import { ArticleView } from "./components/ArticleView/ArticleView";
import { SolarSystem } from "./components/SolarSystem/SolarSystem";
import { TabBar } from "./components/TabBar/TabBar";
import { TabView } from "./components/views/TabView";
import { CommandPrompt } from "./terminal/CommandPrompt";
import { COMMANDS } from "./terminal/commands";
import { TerminalWindow } from "./terminal/TerminalWindow";
import { useTerminal } from "./terminal/useTerminal";

function App() {
    const { view, setView, tabs, dispatch, run, inputRef } = useTerminal();

    return (
        <TerminalWindow view={view} onViewChange={setView}>
            {view === "terminal" ? (
                <>
                    <TabBar
                        open={tabs.open}
                        active={tabs.active}
                        onSelect={(id) => dispatch({ type: "open", id })}
                        onClose={(id) => dispatch({ type: "close", id })}
                    />
                    <section
                        className={
                            tabs.active === "whoami"
                                ? `${styles.whoami}`
                                : `${styles.screen}`
                        }
                    >
                        {tabs.active ? (
                            <TabView id={tabs.active} />
                        ) : (
                            <p className={styles.dim}>
                                No tabs open. Press / and pick one.
                            </p>
                        )}
                    </section>
                    <CommandPrompt
                        commands={COMMANDS}
                        onRun={run}
                        inputRef={inputRef}
                    />
                    <footer className={styles.footer}>
                        <span>/ commands · ←→ tabs · 1-9 jump</span>
                        <span>
                            {tabs.open.length}{" "}
                            {tabs.open.length === 1 ? "tab" : "tabs"} open ·
                            status: in orbit
                        </span>
                    </footer>
                    {tabs.active !== "whoami" && <SolarSystem />}
                </>
            ) : (
                <section className={styles.screen}>
                    <ArticleView />
                </section>
            )}
        </TerminalWindow>
    );
}

export default App;
