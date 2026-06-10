"use client";

import { useEffect, useRef } from "react";

export default function SectionTransition() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let armed = false;
    const armTimer = setTimeout(() => { armed = true; }, 2800);

    const sweep = () => {
      el.style.transition = "none";
      el.style.transform   = "scaleX(0)";
      el.style.opacity     = "1";
      void el.getBoundingClientRect();
      el.style.transition = [
        "transform 0.72s cubic-bezier(0.22, 1, 0.36, 1)",
        "opacity   0.72s cubic-bezier(0.22, 1, 0.36, 1)",
      ].join(", ");
      el.style.transform = "scaleX(1)";
      el.style.opacity   = "0";
    };

    const sections = Array.from(document.querySelectorAll("section[id]"));

    const obs = new IntersectionObserver(
      (entries) => {
        if (!armed) return;
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.boundingClientRect.top > 80) {
            sweep();
          }
        });
      },
      { threshold: 0.06 }
    );

    sections.forEach((s, i) => {
      if (i > 0) obs.observe(s);
    });

    return () => {
      obs.disconnect();
      clearTimeout(armTimer);
    };
  }, []);

  return (
    <div
      ref={ref}
      className="fixed inset-x-0 z-[150] pointer-events-none origin-left"
      style={{
        top: "40vh",
        height: "1px",
        transform: "scaleX(0)",
        opacity: 0,
        background:
          "linear-gradient(90deg, transparent 0%, #7c3aed 20%, #a78bfa 50%, #7c3aed 80%, transparent 100%)",
      }}
    />
  );
}
