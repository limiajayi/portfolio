import { type KeyboardEvent, type Ref, useId, useState } from "react";
// @ts-expect-error CSS modules are loaded by the bundler; their types may not be configured.
import styles from "./CommandPrompt.module.css";
import { type Command, filterCommands, findCommand } from "./commands";

interface CommandPromptProps {
    commands: readonly Command[];
    onRun: (target: string) => void;
    inputRef?: Ref<HTMLInputElement>;
}

export function CommandPrompt({
    commands,
    onRun,
    inputRef,
}: CommandPromptProps) {
    const [value, setValue] = useState("");
    const [highlighted, setHighlighted] = useState(0);
    const [error, setError] = useState("");
    const listId = useId();

    // derived from `value` on every render, so it is never stored in state
    const matches = value.startsWith("/")
        ? filterCommands(commands, value.slice(1))
        : [];
    const open = matches.length > 0;

    function run(command: Command) {
        setValue("");
        setHighlighted(0);
        setError("");
        onRun(command.target);
    }

    function handleKeyDown(e: KeyboardEvent<HTMLInputElement>) {
        switch (e.key) {
            case "ArrowDown":
                if (open) {
                    e.preventDefault();
                    setHighlighted((h) => (h + 1) % matches.length);
                }
                break;
            case "ArrowUp":
                if (open) {
                    e.preventDefault();
                    setHighlighted(
                        (h) => (h - 1 + matches.length) % matches.length,
                    );
                }
                break;
            case "Tab": {
                const pick = matches[highlighted];
                if (pick) {
                    e.preventDefault();
                    setValue(`/${pick.name}`);
                    setHighlighted(0);
                }
                break;
            }
            case "Enter": {
                // list open: run the highlighted one. List closed: only an exact name works ("projects" without the slash).
                const command = open
                    ? matches[highlighted]
                    : findCommand(commands, value);
                if (command) run(command);
                else if (value.trim())
                    setError(`unknown command: ${value.trim()}, try /help`);
                break;
            }
            case "Escape":
                setValue("");
                setHighlighted(0);
                setError("");
                break;
        }
    }

    return (
        <div className={styles.prompt}>
            {open && (
                <ul id={listId} role="listbox" className={styles.list}>
                    {matches.map((c, i) => (
                        <li
                            key={c.name}
                            id={`${listId}-${c.name}`}
                            role="option"
                            tabIndex={-1}
                            aria-selected={i === highlighted}
                            className={
                                i === highlighted ? styles.active : undefined
                            }
                            onMouseDown={(e) => {
                                e.preventDefault();
                                run(c);
                            }}
                        >
                            <span>/{c.name}</span>
                            <span className={styles.description}>
                                {c.description}
                            </span>
                        </li>
                    ))}
                </ul>
            )}
            <div className={styles.row}>
                <span aria-hidden="true" className={styles.chevron}>
                    {">"}
                </span>
                <input
                    ref={inputRef}
                    role="combobox"
                    aria-label="Command prompt"
                    aria-expanded={open}
                    aria-controls={open ? listId : undefined}
                    aria-autocomplete="list"
                    aria-activedescendant={
                        open
                            ? `${listId}-${matches[highlighted]?.name}`
                            : undefined
                    }
                    value={value}
                    onChange={(e) => {
                        setValue(e.target.value);
                        setHighlighted(0);
                        setError("");
                    }}
                    onKeyDown={handleKeyDown}
                    placeholder="Type / to open a tab"
                    autoComplete="off"
                    spellCheck={false}
                />
            </div>
            <div role="status" className={styles.status}>
                {error}
            </div>
        </div>
    );
}
