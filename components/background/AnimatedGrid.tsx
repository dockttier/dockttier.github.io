"use client";

import { useEffect, useRef } from "react";

/**
 * AnimatedGrid renders a slowly drifting perspective-free grid onto a canvas.
 * The grid colour is read from the `--grid-line` CSS variable so it adapts to
 * the active theme. Movement is intentionally subtle and capped to keep the
 * paint cost negligible (≈60fps with a single fill + stroke pass).
 */
export function AnimatedGrid() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    const cell = 46;
    let offset = 0;
    let raf = 0;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = () => {
      const lineColor = getComputedStyle(canvas)
        .getPropertyValue("--grid-line")
        .trim();
      ctx.clearRect(0, 0, width, height);
      ctx.strokeStyle = lineColor || "rgba(148,163,184,0.06)";
      ctx.lineWidth = 1;
      ctx.beginPath();

      const shift = offset % cell;
      for (let x = -cell + shift; x <= width + cell; x += cell) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
      }
      for (let y = -cell + shift; y <= height + cell; y += cell) {
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
      }
      ctx.stroke();
    };

    const tick = () => {
      offset += 0.12;
      draw();
      raf = requestAnimationFrame(tick);
    };

    resize();
    draw();
    if (!prefersReduced) {
      raf = requestAnimationFrame(tick);
    }

    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
