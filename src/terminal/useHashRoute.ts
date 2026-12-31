import { useEffect, useRef } from "react";
import { isTabId, type TabId } from "./tabs";

export type Route =
    { view: "article" } | { view: "terminal"; tab: TabId | null }; // null = terminal view but no tabs open

/**
 *
 * @param hash hash in the url (eg #projects, #article, #terminal)
 * @returns #terminal -> terminal view with no tabs open, #projects -> terminal view on that tab, #article -> article view, anything else -> null
 */
export function parseHash(hash: string): Route | null {
    const id = hash.replace(/^#/, "");
    if (id === "article") return { view: "article" };
    if (id === "terminal") return { view: "terminal", tab: null };
    if (isTabId(id)) return { view: "terminal", tab: id };
    return null;
}

/**
 * takes a plain route and turns it into a hash "article" -> "#article"
 * @param route
 * @returns
 */
export function formatHash(route: Route): string {
    if (route.view === "article") return "#article";
    return `#${route.tab ?? "terminal"}`;
}

export function useHashRoute(
    route: Route,
    onRouteChange: (route: Route) => void,
) {
    const isFirstSync = useRef(true);
    const latestCallback = useRef(onRouteChange);
    useEffect(() => {
        latestCallback.current = onRouteChange;
    });

    // URL to state: on back/forward buttons or someone editing the URL
    useEffect(() => {
        function onHashChange() {
            const next = parseHash(window.location.hash);
            if (next) latestCallback.current(next);
        }
        window.addEventListener("hashchange", onHashChange);
        return () => window.removeEventListener("hashchange", onHashChange);
    }, []);

    // state to URL
    const desired = formatHash(route);
    useEffect(() => {
        if (window.location.hash !== desired) {
            const url = `${window.location.pathname}${window.location.search}${desired}`;
            // the first sync rewrites the starting entry, after that each change is a new history entry
            if (isFirstSync.current) window.history.replaceState(null, "", url);
            else window.history.pushState(null, "", url);
        }
        isFirstSync.current = false;
    }, [desired]);
}
