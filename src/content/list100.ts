export interface ListItem {
    done: number;
    text: string;
}

export const list100: ListItem[] = [
    { done: 0.2, text: "Learn to speak yoruba" },
    { done: 1, text: "Finish PTP" },
    { done: 0.4, text: "Visit every continent" },
    { done: 0.2, text: "[ More to come ]" },
];

export const progress = (items: ListItem[]) =>
    Math.round((items.reduce((sum, item) => sum + item.done, 0) * 100) / 100);
