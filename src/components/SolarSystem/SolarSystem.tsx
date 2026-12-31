import { useRef, useState } from "react";
import { useAnimationFrame } from "../../hooks/useAnimationFrame";
import { drawSolarSystem, SIZE } from "./draw";
import styles from "./SolarSystem.module.css";

export function SolarSystem() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [animate] = useState(
        () => !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    );
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    useAnimationFrame((ms) => {
        const canvas = canvasRef.current;
        const ctx = canvas?.getContext("2d");

        // on small screens, don't bother drawing
        if (!canvas || !ctx || canvas.clientWidth === 0) return;
        drawSolarSystem(ctx, ms / 1000);
    }, animate);

    return (
        <div className={styles.hud}>
            <canvas
                ref={canvasRef}
                width={SIZE * dpr}
                height={SIZE * dpr}
                className={styles.canvas}
            />
            <i />
            <i />
            <i />
            <i />
            <small>
                SOL
                <br />
            </small>
            <em>ORBIT OK</em>
        </div>
    );
}
