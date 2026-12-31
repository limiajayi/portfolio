export const TAB_IDS = [
    "whoami",
    "about",
    "experience",
    "projects",
    "skills",
    "fun",
    "list100",
    "contact",
    "help",
] as const;

export type TabId = (typeof TAB_IDS)[number];

export const isTabId = (value: string): value is TabId =>
    (TAB_IDS as readonly string[]).includes(value);

export interface TabsState {
    open: TabId[];
    active: TabId | null;
}

export type TabsAction =
    | { type: "open"; id: TabId }
    | { type: "close"; id: TabId }
    | { type: "closeAll" }
    | { type: "reset" };

export const initialTabs: TabsState = {
    open: ["whoami", "experience"],
    active: "whoami",
};

export const TAB_LABELS: Record<TabId, string> = {
    whoami: "whoami",
    about: "About",
    experience: "Experience",
    projects: "Projects",
    skills: "Skills",
    fun: "Fun facts",
    list100: "List 100",
    contact: "Contact",
    help: "Help",
};

export function tabsReducer(state: TabsState, action: TabsAction): TabsState {
    switch (action.type) {
        case "open":
            return {
                open: state.open.includes(action.id)
                    ? state.open
                    : [...state.open, action.id],
                active: action.id,
            };
        case "close": {
            const index = state.open.indexOf(action.id);
            if (index === -1) return state;
            const open = state.open.filter((id) => id !== action.id);
            if (state.active !== action.id)
                return { open, active: state.active };
            // closed the active tab, take it's right hand neighbour, else take the left hand neighbour
            return { open, active: open[index] ?? open[index - 1] ?? null };
        }
        case "closeAll":
            return { open: [], active: null };
        case "reset":
            return initialTabs;
    }
}
