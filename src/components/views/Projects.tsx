import { useEffect, useState } from "react";
import { useProjects } from "../../hooks/useProjects";
import styles from "./Gen.module.css";
import local from "./Projects.module.css";

export function Projects({ mode = "menu" }: { mode?: "menu" | "list" }) {
    const { projects, source } = useProjects();
    const [selected, setSelected] = useState(0);
    const count = projects.length;

    useEffect(() => {
        if (mode !== "menu") return;
        function onKeyDown(e: KeyboardEvent) {
            if (e.target instanceof HTMLElement && e.target.tagName === "INPUT")
                return;
            if (e.key === "ArrowDown") {
                e.preventDefault();
                setSelected((s) => (s + 1) % count);
            } else if (e.key === "ArrowUp") {
                e.preventDefault();
                setSelected((s) => (s - 1 + count) % count);
            }
        }
        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
    }, [mode, count]);

    const fromGithub = source === "live" || source === "cached";
    const note =
        source === "loading"
            ? "Loading from GitHub..."
            : source === "fallback"
              ? "Couldn't reach GitHub, showing a saved list."
              : "";

    const renderDetails = (index: number) => {
        const p = projects[index];
        if (!p) return null;

        return (
            <>
                {fromGithub && index === 0 && (
                    <span className={styles.dim}>Current · </span>
                )}
                {p.language && <span className={styles.dim}>{p.language}</span>}
                <p className={styles.text}>{p.description}</p>
                {p.links.map((l) => (
                    <span key={l.url} className={styles.text}>
                        {" "}
                        {"[ "}
                        <a
                            className={styles.link}
                            href={l.url}
                            target="_blank"
                            rel="noreferrer"
                        >
                            {l.label}
                        </a>
                        {" ]"}
                    </span>
                ))}
            </>
        );
    };

    const index = Math.min(selected, count - 1);

    return (
        <section>
            <h2 className={styles.heading}>Projects</h2>
            {note && <p className={`${styles.text} ${styles.dim}`}>{note}</p>}
            {mode === "list" ? (
                projects.map((p, i) => (
                    <div key={p.name} className={styles.row}>
                        <strong>{p.name}</strong>
                        <div>{renderDetails(i)}</div>
                    </div>
                ))
            ) : (
                <div className={local.layout}>
                    <div>
                        {projects.map((p, i) => (
                            <button
                                key={p.name}
                                type="button"
                                className={
                                    i === index
                                        ? `${local.item} ${local.on}`
                                        : local.item
                                }
                                aria-current={i === index ? "true" : undefined}
                                onClick={() => setSelected}
                            >
                                {p.name}
                            </button>
                        ))}
                    </div>
                    <div className={local.detail}>
                        <h3 className={styles.sub}>{projects[index]?.name}</h3>
                        {renderDetails(index)}
                    </div>
                </div>
            )}
        </section>
    );
}
