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
});
