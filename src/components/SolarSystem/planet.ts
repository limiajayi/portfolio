export interface Planet {
    name: string;
    orbitRadius: number;
    secondsPerLap: number;
    size: number;
    color: string;
    ring?: boolean;
    moon?: boolean;
}

export const CORAL = "#ef5b48";
export const SAGE = "#d9dcc4";

export const PLANETS: readonly Planet[] = [
    {
        name: "Mercury",
        orbitRadius: 12,
        secondsPerLap: 6,
        size: 1.6,
        color: "#a9a79a",
    },
    {
        name: "Venus",
        orbitRadius: 21,
        secondsPerLap: 10,
        size: 2.4,
        color: "#e8d9a8",
    },
    {
        name: "Earth",
        orbitRadius: 31,
        secondsPerLap: 15,
        size: 2.6,
        color: "#a8c8a0",
        moon: true,
    },
    {
        name: "Mars",
        orbitRadius: 41,
        secondsPerLap: 22,
        size: 2.2,
        color: CORAL,
    },
    {
        name: "Jupiter",
        orbitRadius: 56,
        secondsPerLap: 40,
        size: 5.2,
        color: "#e6b98a",
    },
    {
        name: "Saturn",
        orbitRadius: 70,
        secondsPerLap: 60,
        size: 4.2,
        color: "#d9c9a0",
        ring: true,
    },
    {
        name: "Uranus",
        orbitRadius: 82,
        secondsPerLap: 90,
        size: 3.2,
        color: "#a6d1cc",
    },
    {
        name: "Neptune",
        orbitRadius: 93,
        secondsPerLap: 130,
        size: 3.2,
        color: "#7f9fd0",
    },
];
