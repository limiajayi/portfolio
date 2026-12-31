import { CORAL, PLANETS, type Planet, SAGE } from "./planet";

// CSS pixels
export const SIZE = 200;
const CENTER = SIZE / 2;
const TAU = Math.PI * 2;

function circle(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    r: number,
) {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, TAU);
}

function drawOrbits(ctx: CanvasRenderingContext2D) {
    ctx.lineWidth = 0.6;
    ctx.strokeStyle = "rgba(217, 220, 196, 0.28)";

    for (const p of PLANETS) {
        circle(ctx, CENTER, CENTER, p.orbitRadius);
        ctx.stroke();
    }
}

function drawSweep(ctx: CanvasRenderingContext2D, seconds: number) {
    const angle = seconds * 0.8;
    ctx.fillStyle = "rgba(239, 91, 72, 0.10)";
    ctx.beginPath();
    ctx.moveTo(CENTER, CENTER);
    ctx.arc(CENTER, CENTER, 98, angle - 0.5, angle);
    ctx.closePath();
    ctx.fill();
}

function drawSun(ctx: CanvasRenderingContext2D) {
    const glow = ctx.createRadialGradient(
        CENTER,
        CENTER,
        1,
        CENTER,
        CENTER,
        12,
    );
    glow.addColorStop(0, CORAL);
    glow.addColorStop(1, "rgba(239, 91, 72, 0)");
    ctx.fillStyle = glow;
    circle(ctx, CENTER, CENTER, 12);
    ctx.fill();
    ctx.fillStyle = SAGE;
    circle(ctx, CENTER, CENTER, 3.4);
    ctx.fill();
}

function drawPlanet(
    ctx: CanvasRenderingContext2D,
    p: Planet,
    index: number,
    seconds: number,
) {
    const angle = index * 0.9 + (seconds * TAU) / p.secondsPerLap; // index spreads the starting positions
    const x = CENTER + p.orbitRadius * Math.cos(angle);
    const y = CENTER + p.orbitRadius * Math.sin(angle);

    ctx.fillStyle = p.color;
    circle(ctx, x, y, p.size);
    ctx.fill();

    if (p.ring) {
        ctx.strokeStyle = p.color;
        ctx.beginPath();
        ctx.ellipse(x, y, p.size * 2, p.size * 0.7, 0.4, 0, TAU);
        ctx.stroke();
    }

    if (p.moon) {
        const m = seconds * 3;
        ctx.fillStyle = SAGE;
        circle(ctx, x + 5 * Math.cos(m), y + 5 * Math.sin(m), 0.9);
        ctx.fill();
    }
}

export function drawSolarSystem(
    ctx: CanvasRenderingContext2D,
    seconds: number,
) {
    // canvas is bigger than SIZE on sharp screens
    // scale so we can draw in css pixels
    const scale = ctx.canvas.width / SIZE;
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    ctx.clearRect(0, 0, SIZE, SIZE);

    drawOrbits(ctx);
    drawSweep(ctx, seconds);
    drawSun(ctx);
    for (let i = 0; i < PLANETS.length; i++) {
        drawPlanet(ctx, PLANETS[i], i, seconds);
    }
}
