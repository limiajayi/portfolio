export interface ContactLink {
    label: string;
    url: string;
}

export const contact = {
    intro: "Say hi:",
    links: [
        { label: "GitHub", url: "https://github.com/limiajayi" },
        {
            label: "LinkedIn",
            url: "https://www.linkedin.com/in/temi-a-70108a28a/",
        },
        { label: "Email", url: "mailto:limiajayi@gmail.com" },
    ] satisfies ContactLink[],
};
