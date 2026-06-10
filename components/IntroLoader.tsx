"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function IntroLoader() {
  const [count,     setCount]     = useState(0);
  const [splitting, setSplitting] = useState(false);
  const [done,      setDone]      = useState(false);

  useEffect(() => {
    let rafId: number;
    const start = performance.now();
    const DURATION = 1450;

    const tick = (now: number) => {
      const t = Math.min((now - start) / DURATION, 1);
      // ease-in-out
      const v = t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
      setCount(Math.round(v * 100));
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setCount(100);
        setTimeout(() => {
          setSplitting(true);
          setTimeout(() => setDone(true), 580);
        }, 140);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  if (done) return null;

  return (
    <div className="fixed inset-0 z-[200] overflow-hidden pointer-events-none">
      {/* Top panel */}
      <motion.div
        className="absolute inset-x-0 top-0 bg-[#060612]"
        style={{ height: "50%" }}
        animate={splitting ? { y: "-100%" } : { y: "0%" }}
        transition={{ duration: 0.52, ease: [0.76, 0, 0.24, 1] }}
      />

      {/* Bottom panel */}
      <motion.div
        className="absolute inset-x-0 bottom-0 bg-[#060612]"
        style={{ height: "50%" }}
        animate={splitting ? { y: "100%" } : { y: "0%" }}
        transition={{ duration: 0.52, ease: [0.76, 0, 0.24, 1] }}
      />

      {/* Counter — fades out before split */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center"
        animate={splitting ? { opacity: 0 } : { opacity: 1 }}
        transition={{ duration: 0.12 }}
      >
        <span
          className="font-serif font-black text-white tabular-nums select-none"
          style={{ fontSize: "clamp(72px, 12vw, 140px)" }}
        >
          {count}
        </span>
      </motion.div>

      {/* Progress bar */}
      <motion.div
        className="absolute bottom-0 left-0"
        style={{
          height: "2px",
          width: `${count}%`,
          background: "linear-gradient(90deg, rgba(124,58,237,0.4) 0%, #7c3aed 60%, #a78bfa 100%)",
        }}
        animate={splitting ? { opacity: 0 } : { opacity: 1 }}
        transition={{ duration: 0.12 }}
      />
    </div>
  );
}
