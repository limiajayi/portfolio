import { useEffect, useRef } from "react";

const STATIC_FRAME_MS = 4000;

export function useAnimationFrame(
    callback: (ms: number) => void,
    animate = true,
) {
    const saved = useRef(callback);

    useEffect(() => {
        saved.current = callback;
    });

    useEffect(() => {
        // conditional for reduced motion users
        if (!animate) {
            saved.current(STATIC_FRAME_MS); // draw once
            return; // there's no loop so nothing to cleanup
        }
        let id = 0;
        const loop = (ms: number) => {
            saved.current(ms); // draw the current frame
            id = requestAnimationFrame(loop); // book the next frame
        };
        id = requestAnimationFrame(loop); // kick it off again
        return () => cancelAnimationFrame(id); // clean it up (runs on unmount)
    }, [animate]);
}
