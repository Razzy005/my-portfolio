"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

export default function Contact() {
  const ref    = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [hovered, setHovered] = useState(false);

  return (
    <section
      id="contact"
      ref={ref}
      className="py-40 lg:py-60 px-6 lg:px-14 relative overflow-hidden"
    >
      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `
            radial-gradient(ellipse 65% 55% at 50% 100%, rgba(124,58,237,0.11) 0%, transparent 60%),
            radial-gradient(ellipse 40% 40% at 20% 25%, rgba(37,99,235,0.05) 0%, transparent 55%)
          `,
        }}
      />

      {/* Top rule */}
      <div className="absolute top-0 inset-x-6 lg:inset-x-14 h-px bg-white/[0.04]" />

      <div className="max-w-5xl mx-auto text-center">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex items-center justify-center gap-2.5 mb-14"
        >
          <span className="w-6 h-px bg-gradient-to-r from-transparent to-purple-500" />
          <span className="font-mono text-purple-400 text-[11px] tracking-[0.22em] uppercase">Contact</span>
          <span className="w-6 h-px bg-gradient-to-l from-transparent to-purple-500" />
        </motion.div>

        {/* Massive headline — two lines */}
        <div className="overflow-hidden mb-3">
          <motion.h2
            initial={{ y: "105%" }}
            animate={inView ? { y: "0%" } : {}}
            transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif font-black text-white leading-none tracking-tight"
            style={{ fontSize: "clamp(52px, 11.5vw, 168px)" }}
          >
            Let&apos;s build
          </motion.h2>
        </div>
        <div className="overflow-hidden mb-14">
          <motion.h2
            initial={{ y: "105%" }}
            animate={inView ? { y: "0%" } : {}}
            transition={{ duration: 1.05, delay: 0.07, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif font-black text-gradient italic leading-none tracking-tight"
            style={{ fontSize: "clamp(52px, 11.5vw, 168px)" }}
          >
            something.
          </motion.h2>
        </div>

        {/* Italic sub */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.28 }}
          className="font-serif italic text-purple-400 text-xl lg:text-2xl mb-14"
        >
          Available for freelance work right now.
        </motion.p>

        {/* Email link */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.42 }}
          className="mb-8"
        >
          <a
            href="mailto:erasmogomes05@outlook.com"
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            className="relative inline-block font-sans text-2xl lg:text-4xl font-bold text-white hover:text-purple-200 hover:scale-[1.04] transition-all duration-300 tracking-wide origin-center"
            data-cursor-hover
          >
            erasmogomes05@outlook.com
            {/* Animated underline */}
            <motion.span
              className="absolute -bottom-1 left-0 h-px bg-gradient-to-r from-purple-500 to-blue-400"
              animate={{ width: hovered ? "100%" : "0%" }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            />
          </a>
        </motion.div>

        {/* Response time */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.7, delay: 0.58 }}
          className="font-mono text-gray-600 text-[11px] tracking-[0.2em]"
        >
          Response time: under 24 hours
        </motion.p>
      </div>
    </section>
  );
}
