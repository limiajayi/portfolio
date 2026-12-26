import { useEffect, useState } from "react";
import {
    fallbackProjects,
    GITHUB_USER,
    type Project,
} from "../content/project";
import { readCache, writeCache } from "../lib/cache";
import { fetchProjects } from "../lib/github";

const CACHE_KEY = `projects:v1:${GITHUB_USER}`;
const MAX_AGE_MS = 10 * 60 * 1000;

type Source = "loading" | "cached" | "live" | "fallback";

export function useProjects() {
    // read cache once, during the first render
    const [cached] = useState(() =>
        readCache<Project[]>(CACHE_KEY, MAX_AGE_MS),
    );
    const [projects, setProjects] = useState<Project[]>(
        cached?.data ?? fallbackProjects,
    );
    const [source, setSource] = useState<Source>(
        cached?.fresh ? "cached" : "loading",
    );

    useEffect(() => {
        // if it's fresh, don't call GitHub at all
        if (cached?.fresh) return;

        const controller = new AbortController();
        fetchProjects(controller.signal)
            .then((live) => {
                if (live.length > 0) {
                    writeCache(CACHE_KEY, live);
                    setProjects(live);
                    setSource("live");
                } else {
                    // no repo has the topic yet, show fallback list
                    setProjects(fallbackProjects);
                    setSource("fallback");
                }
            })
            .catch((err: unknown) => {
                if (err instanceof DOMException && err.name === "AbortError")
                    return;
                setSource(cached ? "cached" : "fallback");
            });
    }, [cached]);

    return { projects, source };
}
