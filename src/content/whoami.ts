export const whoami = {
    greeting: "Hi, I'm",
    name: "Temi",
    blurb: [
        "[to be written]",
        "IT'S CALLED THE MIDWEST",
        "don't joke lad",
        "this one's rare!",
    ],
    photo: "/temi.jpg",
};

export const chooseBlurb = () => {
    const arr = whoami.blurb;
    return arr[Math.floor(Math.random() * arr.length)];
};
