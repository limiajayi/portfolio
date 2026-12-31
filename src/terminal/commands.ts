export interface Command {
    name: string; // what's typed with a slash
    description: string; // shown alongside each command
    target: string; // what gets passed to onRun (ie 100 - list100)
}

export const COMMANDS: readonly Command[] = [
    { name: "whoami", description: "Who I am right now", target: "whoami" },
    { name: "about", description: "My story so far", target: "about" },
    {
        name: "experience",
        description: "Where I’ve worked",
        target: "experience",
    },
    { name: "projects", description: "Things I’ve built", target: "projects" },
    { name: "skills", description: "What I work with", target: "skills" },
    { name: "fun", description: "Fun facts", target: "fun" },
    {
        name: "list100",
        description: "Things to do before I die",
        target: "list100",
    },
    { name: "100", description: "Alias of /list100", target: "list100" },
    { name: "contact", description: "Get in touch", target: "contact" },
    { name: "help", description: "Show available commands", target: "help" },
    { name: "close", description: "Close this tab", target: "close" },
    { name: "closeall", description: "Close all tabs", target: "closeall" },
    { name: "reset", description: "Reset to defaults", target: "reset" },
    {
        name: "article",
        description: "Switch to article view",
        target: "article",
    },
    {
        name: "terminal",
        description: "Switch to terminal view",
        target: "terminal",
    },
];

/**
 *
 * @param commands
 * @param query
 * @returns commands whose names starts with the query. An empty query matches everything
 */
export function filterCommands(
    commands: readonly Command[],
    query: string,
): Command[] {
    const q = query.trim().toLowerCase();
    return commands.filter((c) => c.name.startsWith(q));
}

export function findCommand(
    commands: readonly Command[],
    text: string,
): Command | undefined {
    const q = text.trim().replace(/^\//, "").toLowerCase();
    return commands.find((c) => c.name === q);
}
