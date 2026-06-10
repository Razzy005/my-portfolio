"use client";

import { useEffect, useRef } from "react";

export default function CustomCursor() {
  const dotRef  = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dot  = dotRef.current;
    const ring = ringRef.current;
    const glow = glowRef.current;
    if (!dot || !ring || !glow) return;

    let mx = -200, my = -200;
    let dx = -200, dy = -200;
    let rx = -200, ry = -200;
    let hovering = false;
    let rafId: number;

    const lerp = (a: number, b: number, n: number) => a + (b - a) * n;

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      hovering = !!(e.target as HTMLElement).closest("[data-cursor-hover], a, button");
    };

    const tick = () => {
      dx = lerp(dx, mx, 0.9);
      dy = lerp(dy, my, 0.9);
      rx = lerp(rx, mx, 0.1);
      ry = lerp(ry, my, 0.1);

      const dotSize  = hovering ? 10 : 8;
      const ringSize = hovering ? 52 : 40;

      dot.style.transform  = `translate(${dx - dotSize / 2}px, ${dy - dotSize / 2}px)`;
      dot.style.width      = `${dotSize}px`;
      dot.style.height     = `${dotSize}px`;
      dot.style.background = hovering ? "#a78bfa" : "#7c3aed";
      dot.style.boxShadow  = hovering
        ? "0 0 16px rgba(124,58,237,0.95), 0 0 36px rgba(124,58,237,0.5)"
        : "0 0 8px rgba(124,58,237,0.7)";

      ring.style.transform   = `translate(${rx - ringSize / 2}px, ${ry - ringSize / 2}px)`;
      ring.style.width       = `${ringSize}px`;
      ring.style.height      = `${ringSize}px`;
      ring.style.borderColor = hovering
        ? "rgba(167,139,250,0.7)"
        : "rgba(124,58,237,0.35)";

      dot.style.opacity  = "1";
      ring.style.opacity = "1";

      // Cursor glow: follows raw mouse position instantly (no lerp needed for a soft blob)
      glow.style.transform = `translate(${mx - 150}px, ${my - 150}px)`;

      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      {/* Soft purple glow blob — follows cursor */}
      <div
        ref={glowRef}
        className="fixed top-0 left-0 z-[9990] pointer-events-none"
        style={{
          width: 300,
          height: 300,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(124,58,237,0.08) 0%, transparent 70%)",
          transform: "translate(-400px, -400px)",
        }}
      />
      <div
        ref={dotRef}
        className="fixed top-0 left-0 z-[9999] pointer-events-none rounded-full"
        style={{ width: 8, height: 8, opacity: 0, transition: "width 0.2s, height 0.2s, background 0.2s, box-shadow 0.2s" }}
      />
      <div
        ref={ringRef}
        className="fixed top-0 left-0 z-[9998] pointer-events-none rounded-full border"
        style={{ width: 40, height: 40, opacity: 0, transition: "width 0.25s, height 0.25s, border-color 0.25s" }}
      />
    </>
  );
}
