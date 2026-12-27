"use client";

import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const tau = Math.PI * 2;
const { cos, sin } = Math;

// Cross sections along a trefoil, in an orthogonal frame normal to its tangent.
function ring(t: number) {
  const x = sin(t) + 2 * sin(2 * t),
    y = cos(t) - 2 * cos(2 * t),
    z = -sin(3 * t);
  const dx = cos(t) + 4 * cos(2 * t),
    dy = -sin(t) + 4 * sin(2 * t),
    dz = -3 * cos(3 * t);
  const flat = Math.hypot(dx, dy),
    length = Math.hypot(flat, dz);
  const nx = -dy / flat,
    ny = dx / flat;
  return {
    x,
    y,
    z,
    nx,
    ny,
    bx: (-ny * dz) / length,
    by: (nx * dz) / length,
    bz: flat / length,
  };
}

function paint(ctx: CanvasRenderingContext2D, light: boolean) {
  let seed = 42;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  ctx.clearRect(0, 0, 640, 580);
  const accent = light ? "0,112,111" : "80,255,220";
  function dot(x: number, y: number, r: number, a: number) {
    ctx.fillStyle = "rgba(" + accent + "," + a + ")";
    ctx.beginPath();
    ctx.arc(x, y, r, 0, tau);
    ctx.fill();
  }
  for (let i = 0; i < 1450; i++) {
    const a = random() * tau,
      radius = 80 + random() * 242;
    dot(
      320 + radius * cos(a),
      285 + radius * sin(a) * 0.87,
      random() ** 3 * 1.35 + 0.24,
      random() * 0.72,
    );
  }
  ctx.save();
  ctx.translate(320, 283);
  ctx.rotate(0.32);
  const count = 420,
    rings = Array.from({ length: count + 1 }, (_, i) =>
      ring((i * tau) / count),
    );
  // Paint the back strands first to retain the three over/under crossings.
  const strips = rings
    .slice(0, -1)
    .map((r, i) => ({ i, z: r.z }))
    .sort((a, b) => a.z - b.z);
  const point = (i: number, j: number) => {
    const r = rings[i],
      angle = (j / 88 + (i / count) * 2) * tau;
    const a = cos(angle) * 0.69,
      b = sin(angle) * 0.69;
    return {
      x: (r.x + a * r.nx + b * r.bx) * 74,
      y: (r.y + a * r.ny + b * r.by) * 74 + 20,
      z: r.z + b * r.bz,
      face: sin(angle),
    };
  };
  ctx.lineCap = "round";
  for (const { i } of strips) {
    const r = rings[i];
    const shade = light ? "239,249,247" : "4,15,23";
    ctx.beginPath();
    ctx.moveTo(r.x * 74, r.y * 74 + 20);
    ctx.lineTo(rings[i + 1].x * 74, rings[i + 1].y * 74 + 20);
    ctx.strokeStyle = "rgba(" + shade + ",.075)";
    ctx.lineWidth = 98;
    ctx.stroke();
    for (let j = 0; j < 88; j++) {
      const p = point(i, j),
        q = point(i + 1, j);
      const depth = (p.z + 1.7) / 3.4;
      const shine = (0.5 + 0.5 * cos(j * 0.285 + i * 0.033)) ** 3;
      const glow =
        (depth * 0.52 + 0.23 + shine * 0.25) * (p.face < 0 ? 0.32 : 1);
      const blue = 0.5 + 0.5 * sin(i * 0.045 + j * 0.016);
      ctx.strokeStyle = light
        ? "rgba(0," + (75 + blue * 69) + ",136," + glow + ")"
        : "rgba(" +
          (15 + shine * 135) +
          "," +
          (148 + blue * 103) +
          "," +
          (248 - blue * 41) +
          "," +
          glow +
          ")";
      ctx.lineWidth = 0.42 + glow * 0.85;
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
      ctx.lineTo(q.x, q.y);
      ctx.stroke();
      if (i % 4 === 0 && j % 2 === 0)
        dot(p.x, p.y, 0.48 + random() * 0.86, glow + 0.12);
      if (random() < 0.04)
        dot(
          p.x + (random() - 0.5) * 90,
          p.y + (random() - 0.5) * 90,
          random() * 1.18,
          random() * 0.8,
        );
    }
  }
  ctx.restore();
}

export default function Knot() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    const element = canvas.current!;
    const ctx = element.getContext("2d");
    if (!ctx) return;
    const draw = () => {
      const dpr = Math.min(devicePixelRatio, 2);
      element.width = 640 * dpr;
      element.height = 580 * dpr;
      ctx.scale(dpr, dpr);
      paint(ctx, document.documentElement.dataset.theme === "light");
    };
    draw();
    const observer = new MutationObserver(draw);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
    return () => observer.disconnect();
  }, []);
  return (
    <div className={"art" + (paused ? " paused" : "")}>
      <div className="orbit" aria-hidden="true">
        <i />
        <i />
      </div>
      <canvas ref={canvas} aria-hidden="true" />
      <div className="orbit front" aria-hidden="true">
        <i />
        <i />
      </div>
      <button
        type="button"
        className="motion-toggle"
        onClick={() => setPaused(!paused)}
        aria-label={
          paused ? "Play background animation" : "Pause background animation"
        }
      >
        {paused ? <Play size={14} /> : <Pause size={14} />}
      </button>
    </div>
  );
}
