import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { CommandPrompt } from "./CommandPrompt";
import { COMMANDS } from "./commands";

function setup() {
    const onRun = vi.fn();
    render(<CommandPrompt commands={COMMANDS} onRun={onRun} />);
    return {
        onRun,
        user: userEvent.setup(),
        input: screen.getByRole("combobox"),
    };
}

describe("CommandPrompt", () => {
    it("typing '/' lists every command", async () => {
        const { user, input } = setup();
        await user.type(input, "/");
        expect(screen.getAllByRole("option")).toHaveLength(COMMANDS.length);
    });

    it("filters by prefix", async () => {
        const { user, input } = setup();
        await user.type(input, "/pro");
        expect(screen.getAllByRole("option")).toHaveLength(1);
        expect(screen.getByRole("option")).toHaveTextContent("/projects");
    });

    it("ArrowDown moves the highlight", async () => {
        const { user, input } = setup();
        await user.type(input, "/");
        await user.keyboard("{ArrowDown}");
        expect(screen.getAllByRole("option")[1]).toHaveAttribute(
            "aria-selected",
            "true",
        );
    });

    it("Tab autocompletes the highlighted command", async () => {
        const { user, input } = setup();
        await user.type(input, "/pro");
        await user.keyboard("{Tab}");
        expect(input).toHaveValue("/projects");
    });

    it("Enter on a partial match runs the highlighted command and clears the input", async () => {
        const { user, input, onRun } = setup();
        await user.type(input, "/pro{Enter}");
        expect(onRun).toHaveBeenCalledWith("projects");
        expect(input).toHaveValue("");
    });

    it("lists /100 as its own entry and runs it as list100", async () => {
        const { user, input, onRun } = setup();
        await user.type(input, "/1");
        expect(screen.getByRole("option")).toHaveTextContent("/100");
        await user.keyboard("{Enter}");
        expect(onRun).toHaveBeenCalledWith("list100");
    });

    it("accepts a command typed without the slash", async () => {
        const { user, input, onRun } = setup();
        await user.type(input, "projects{Enter}");
        expect(onRun).toHaveBeenCalledWith("projects");
    });

    it("shows an error and runs nothing for an unknown command", async () => {
        const { user, input, onRun } = setup();
        await user.type(input, "/zzz{Enter}");
        expect(onRun).not.toHaveBeenCalled();
        expect(screen.getByRole("status")).toHaveTextContent(
            /unknown command/i,
        );
    });

    it("Escape clears the input and closes the list", async () => {
        const { user, input } = setup();
        await user.type(input, "/pro");
        await user.keyboard("{Escape}");
        expect(input).toHaveValue("");
        expect(screen.queryByRole("option")).not.toBeInTheDocument();
    });
});
