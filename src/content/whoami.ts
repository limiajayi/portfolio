export const whoami = {
    greeting: "Hi, I'm",
    name: "Temi",
    blurb: [
        "[TODO: to be written]",
        "Rhea Ripley is the best wrestler in the world - The Ripler",
        "yea don't joke lad",
        "this one's rare!",
    ],
    photo: "/temi.jpg",
};

export const chooseBlurb = () => {
    const arr = whoami.blurb;
    return arr[Math.floor(Math.random() * arr.length)];
};
