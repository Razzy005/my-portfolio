"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const STATS = [
  { value: "3+",    label: "Live Projects" },
  { value: "24/7",  label: "Uptime"        },
  { value: "2 Yrs", label: "Building"      },
  { value: "CTO",   label: "at 19"         },
];

export default function About() {
  const ref     = useRef<HTMLElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const textRef  = useRef<HTMLDivElement>(null);
  const statsIn  = useInView(statsRef, { once: true, margin: "-60px" });
  const textIn   = useInView(textRef,  { once: true, margin: "-80px" });

  return (
    <section id="about" ref={ref} className="relative py-32 lg:py-48 px-6 lg:px-14">
      {/* Ambient */}
      <div
        className="absolute top-0 right-0 w-[700px] h-[700px] pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(124,58,237,0.055) 0%, transparent 65%)",
          filter: "blur(70px)",
        }}
      />

      <div className="max-w-7xl mx-auto">
        {/* Label */}
        <motion.div
          initial={{ opacity: 0, x: -12 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-2.5 mb-16 lg:mb-20"
        >
          <span className="w-6 h-px bg-purple-500" />
          <span className="font-mono text-purple-400 text-[11px] tracking-[0.22em] uppercase">About</span>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-32 items-start">
          {/* Left — paragraph */}
          <motion.div
            ref={textRef}
            initial={{ opacity: 0, y: 24 }}
            animate={textIn ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <p
              className="font-serif font-bold text-white leading-[1.2]"
              style={{ fontSize: "clamp(22px, 3vw, 42px)" }}
            >
              CS student and co-founder of KSE Brand Lab. I build automation systems, websites, and AI-powered tools that work in production. Currently open for freelance work.
            </p>
          </motion.div>

          {/* Right — stats grid */}
          <div ref={statsRef} className="grid grid-cols-2 gap-4">
            {STATS.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 20 }}
                animate={statsIn ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.65, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="p-6 rounded-2xl border border-white/[0.06] bg-white/[0.02]"
              >
                <div
                  className="font-serif font-black text-gradient mb-1"
                  style={{ fontSize: "clamp(26px, 3.5vw, 40px)" }}
                >
                  {s.value}
                </div>
                <div className="font-mono text-gray-500 text-[10px] tracking-[0.18em] uppercase">
                  {s.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
