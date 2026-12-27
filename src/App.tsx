// @ts-expect-error CSS modules are loaded by the bundler; their types may not be configured.
import styles from "./App.module.css";
import { TabBar } from "./components/TabBar/TabBar";
import { CommandPrompt } from "./terminal/CommandPrompt";
import { COMMANDS } from "./terminal/commands";
import { TerminalWindow } from "./terminal/TerminalWindow";
import { TAB_LABELS } from "./terminal/tabs";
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
                    <section className={styles.screen}>
                        {tabs.active ? (
                            <p>
                                [step 2] the “{TAB_LABELS[tabs.active]}” view
                                goes here
                            </p>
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
                            {tabs.open.length === 1 ? "tab" : "tabs"} open
                        </span>
                    </footer>
                </>
            ) : (
                <section className={styles.screen}>
                    <p>[step 2] the article view goes here</p>
                </section>
            )}
        </TerminalWindow>
    );
}

export default App;
