import { useCallback, useEffect, useReducer, useRef, useState } from "react";
import { initialTabs, isTabId, type TabsState, tabsReducer } from "./tabs";
import { parseHash, type Route, useHashRoute } from "./useHashRoute";

export type View = "terminal" | "article";

function startRoute(): Route {
    const fromUrl = parseHash(window.location.hash);
    if (fromUrl) return fromUrl;
    const narrow = window.matchMedia("(max-width: 700px)").matches;
    return narrow ? { view: "article" } : { view: "terminal", tab: "whoami" };
}

function tabsFor(route: Route): TabsState {
    if (route.view === "terminal" && route.tab)
        return { open: [route.tab], active: route.tab };
    if (route.view === "terminal") return { open: [], active: null };
    return initialTabs;
}

export function useTerminal() {
    const [start] = useState(startRoute);
    const [view, setView] = useState<View>(start.view);
    const [tabs, dispatch] = useReducer(tabsReducer, start, tabsFor);
    const inputRef = useRef<HTMLInputElement>(null);

    useHashRoute(
        view === "article"
            ? { view: "article" }
            : { view: "terminal", tab: tabs.active },
        (route) => {
            setView(route.view);
            if (route.view === "terminal") {
                if (route.tab) dispatch({ type: "open", id: route.tab });
                else dispatch({ type: "closeAll" });
            }
        },
    );

    const run = useCallback(
        (target: string) => {
            if (isTabId(target)) {
                dispatch({ type: "open", id: target });
                return;
            }
            switch (target) {
                case "close":
                    if (tabs.active)
                        dispatch({ type: "close", id: tabs.active });
                    break;
                case "closeall":
                    dispatch({ type: "closeAll" });
                    break;
                case "reset":
                    dispatch({ type: "reset" });
                    break;
                case "article":
                    setView("article");
                    break;
                case "terminal":
                    setView("terminal");
                    break;
            }
        },
        [tabs.active],
    );

    // keyboard shortcuts - "/" focuses the prompt, arrows and 1-9 switches tabs
    useEffect(() => {
        if (view !== "terminal") return;
        function onKeyDown(e: KeyboardEvent) {
            const target = e.target;
            if (
                target instanceof HTMLElement &&
                (target.tagName === "INPUT" || target.isContentEditable)
            )
                return;
            if (e.metaKey || e.ctrlKey || e.altKey) return;

            if (e.key === "/") {
                inputRef.current?.focus();
            } else if (
                (e.key === "ArrowRight" || e.key === "ArrowLeft") &&
                tabs.active
            ) {
                const step = e.key === "ArrowRight" ? 1 : -1;
                const next =
                    tabs.open[
                        (tabs.open.indexOf(tabs.active) +
                            step +
                            tabs.open.length) %
                            tabs.open.length
                    ];
                if (next) dispatch({ type: "open", id: next });
            } else if (/[1-9]$/.test(e.key)) {
                const id = tabs.open[Number(e.key) - 1];
                if (id) dispatch({ type: "open", id });
            }
        }

        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
    }, [view, tabs]);

    return { view, setView, tabs, dispatch, run, inputRef };
}
