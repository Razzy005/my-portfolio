"use client";

import { motion } from "framer-motion";
import dynamic from "next/dynamic";

const Particles = dynamic(() => import("./ParticleBackground"), { ssr: false });

const WORDS = ["I", "build", "things", "that", "work."];

// Timing constants for the cinematic sequence
const BLACK_HOLD   = 0.5;  // hold black for 0.5s (PageTransition fades at 0.55s)
const WORD_START   = 2.3;  // first word hits after intro loader finishes
const WORD_STAGGER = 0.13; // gap between each word slamming in

export default function Hero() {
  return (
    <section className="relative h-screen flex flex-col justify-center overflow-hidden px-6 lg:px-14">
      {/* Gradient mesh background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `
            radial-gradient(ellipse 70% 85% at 78% 18%, rgba(124,58,237,0.55) 0%, transparent 60%),
            radial-gradient(ellipse 50% 60% at 10% 82%, rgba(37,99,235,0.22) 0%, transparent 55%)
          `,
        }}
      />

      {/* Three.js particles with magnetic cursor effect */}
      <Particles />

      {/* Depth overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#060612] via-[#060612]/10 to-transparent pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#060612]/60 via-transparent to-transparent pointer-events-none" />
      <div className="absolute top-0 inset-x-0 h-24 bg-gradient-to-b from-[#060612]/50 to-transparent pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 max-w-6xl">
        {/* Eyebrow — slides in after words settle */}
        <motion.div
          initial={{ opacity: 0, x: -14 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: BLACK_HOLD + 0.9, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center gap-2.5 mb-10"
        >
          <span className="w-6 h-px bg-purple-500" />
          <span className="font-mono text-[11px] text-purple-400 tracking-[0.22em] uppercase">
            Developer & Founder
          </span>
        </motion.div>

        {/* Headline — each word slams in with spring weight */}
        <h1
          className="font-serif font-black text-white leading-[0.88] tracking-[-0.02em] mb-10"
          style={{ fontSize: "clamp(58px, 11.5vw, 190px)" }}
        >
          {WORDS.map((word, i) => (
            <span
              key={i}
              className="inline-block overflow-hidden"
              style={{ marginRight: "0.18em" }}
            >
              <motion.span
                className="inline-block"
                initial={{ y: "115%", opacity: 0 }}
                animate={{ y: "0%",   opacity: 1 }}
                transition={{
                  y: {
                    type: "spring",
                    stiffness: 72,
                    damping: 13,
                    delay: WORD_START + i * WORD_STAGGER,
                  },
                  opacity: {
                    duration: 0.25,
                    delay: WORD_START + i * WORD_STAGGER,
                    ease: "easeOut",
                  },
                }}
              >
                {word}
              </motion.span>
            </span>
          ))}
        </h1>

        {/* Mono subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: WORD_START + WORDS.length * WORD_STAGGER + 0.2,
            duration: 0.6,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="font-mono text-gray-500 text-sm tracking-[0.14em] mb-14"
        >
          Automation · Web Development · AI Tools
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: WORD_START + WORDS.length * WORD_STAGGER + 0.42,
            duration: 0.6,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <button
            onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
            className="group relative inline-flex items-center gap-3 px-8 py-4 rounded-full border border-purple-500/40 text-white text-sm font-medium tracking-wide overflow-hidden"
            data-cursor-hover
          >
            <span className="absolute inset-0 bg-gradient-to-r from-purple-600 to-purple-500 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] rounded-full" />
            <span className="relative">See the work</span>
            <motion.span
              className="relative"
              animate={{ x: [0, 5, 0] }}
              transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
            >
              →
            </motion.span>
          </button>
        </motion.div>
      </div>

      {/* Open to work badge — top right */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          delay: WORD_START + WORDS.length * WORD_STAGGER + 0.5,
          duration: 0.5,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="absolute top-[88px] right-0 z-10 flex items-center gap-2 px-3 py-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/[0.06]"
      >
        <span className="relative flex h-2 w-2 shrink-0">
          <span
            className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"
            style={{ animation: "live-ping 1.4s ease-out infinite" }}
          />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
        </span>
        <span className="font-mono text-emerald-400 text-[10px] tracking-[0.2em] uppercase">
          Open to work
        </span>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          delay: WORD_START + WORDS.length * WORD_STAGGER + 1.0,
          duration: 1,
        }}
        className="absolute bottom-10 right-8 lg:right-14 z-10 flex flex-col items-center gap-2"
      >
        <span
          className="font-mono text-gray-600 text-[10px] tracking-[0.22em] uppercase"
          style={{ writingMode: "vertical-rl" }}
        >
          Scroll
        </span>
        <motion.div
          className="w-px bg-gradient-to-b from-purple-600 to-transparent"
          animate={{ height: [0, 52, 0] }}
          transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
        />
      </motion.div>
    </section>
  );
}
