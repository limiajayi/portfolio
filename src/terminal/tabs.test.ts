import { describe, expect, it } from "vitest";
import { type TabsState, tabsReducer } from "./tabs";

const start: TabsState = { open: ["whoami"], active: "whoami" };

describe("tabsReducer", () => {
    it("opens a new tab and makes it active", () => {
        expect(tabsReducer(start, { type: "open", id: "about" })).toEqual({
            open: ["whoami", "about"],
            active: "about",
        });
    });

    it("focuses an already-open tab instead of duplicating it", () => {
        const s = tabsReducer(
            { open: ["whoami", "about"], active: "about" },
            { type: "open", id: "whoami" },
        );
        expect(s).toEqual({ open: ["whoami", "about"], active: "whoami" });
    });

    it("activates a neighbour when the active tab closes", () => {
        const s = tabsReducer(
            { open: ["whoami", "about", "skills"], active: "about" },
            { type: "close", id: "about" },
        );
        expect(s.open).toEqual(["whoami", "skills"]);
        expect(s.active).toBe("skills");
    });

    it("closing the last tab leaves an empty state", () => {
        expect(tabsReducer(start, { type: "close", id: "whoami" })).toEqual({
            open: [],
            active: null,
        });
    });
    it("closeAll empties everything", () => {
        expect(
            tabsReducer(
                { open: ["whoami", "about"], active: "about" },
                { type: "closeAll" },
            ),
        ).toEqual({ open: [], active: null });
    });
    it("reset goes back to whoami only", () => {
        expect(
            tabsReducer(
                { open: ["about", "skills"], active: "skills" },
                { type: "reset" },
            ),
        ).toEqual(start);
    });
});
