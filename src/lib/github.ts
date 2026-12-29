import { GITHUB_USER, PORTFOLIO_TOPIC, type Project } from "../content/project";

interface GithubRepo {
    name: string;
    description: string | null;
    language: string | null;
    html_url: string;
    homepage: string | null;
    pushed_at: string;
    topics?: string[];
    archived: boolean;
}

export function toProjects(repos: GithubRepo[]): Project[] {
    return repos
        .filter((r) => r.topics?.includes(PORTFOLIO_TOPIC) && !r.archived)
        .sort((a, b) => Date.parse(b.pushed_at) - Date.parse(a.pushed_at))
        .map((r) => ({
            name: r.name.replace(/-/g, " "),
            description: r.description ?? "",
            language: r.language,
            pushedAt: r.pushed_at,
            links: [
                { label: "GitHub", url: r.html_url },
                ...(r.homepage ? [{ label: "Page", url: r.homepage }] : []),
            ],
        }));
}

export async function fetchProjects(signal?: AbortSignal): Promise<Project[]> {
    const res = await fetch(
        `https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&sort=pushed`,
        { signal },
    );

    if (!res.ok) throw new Error(`GitHub responded ${res.status}`);
    return toProjects(await res.json());
}
