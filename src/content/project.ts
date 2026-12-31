export interface Project {
    name: string;
    description: string;
    language: string | null;
    links: { label: string; url: string }[];
    pushedAt?: string;
}

export const GITHUB_USER = "limiajayi";
export const PORTFOLIO_TOPIC = "portfolio";

export const fallbackProjects: Project[] = [
    {
        name: "Affirmations",
        description:
            "A collection of short, personal quotes that keeps me going.",
        language: "JavaScript",
        links: [],
    },
    {
        name: "PlotThePlot Demo",
        description: "",
        language: "TypeScript",
        links: [],
    },
    {
        name: "Prepper Agent",
        description: "A potential summarising agent.",
        language: "JavaScript",
        links: [],
    },
    {
        name: "Java Space Game",
        description: "A command line game about the solar system.",
        language: "Java",
        links: [],
    },
];
