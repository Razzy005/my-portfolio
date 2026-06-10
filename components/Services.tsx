"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const SERVICES = [
  {
    number: "01",
    title: "Social Media DM Automation",
    description:
      "Fully automated Instagram and Facebook DM systems that respond to leads 24/7 and push prospects exactly where you need them.",
  },
  {
    number: "02",
    title: "Portfolio & Brand Websites",
    description:
      "Clean, fast, conversion-focused websites for freelancers and small agencies — designed to impress and built to last.",
  },
  {
    number: "03",
    title: "AI Chat Widgets",
    description:
      "Custom AI assistants trained on your business, embedded in your site to handle FAQ, capture leads, and book calls.",
  },
];

export default function Services() {
  const ref    = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="services" ref={ref} className="py-32 lg:py-44 px-6 lg:px-14 relative">
      {/* Ambient */}
      <div
        className="absolute left-0 top-1/2 -translate-y-1/2 w-[500px] h-[500px] pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(124,58,237,0.05) 0%, transparent 65%)",
          filter: "blur(70px)",
        }}
      />

      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-20">
          <motion.div
            initial={{ opacity: 0, x: -12 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-2.5 mb-6"
          >
            <span className="w-6 h-px bg-purple-500" />
            <span className="font-mono text-purple-400 text-[11px] tracking-[0.22em] uppercase">Services</span>
          </motion.div>

          <div className="overflow-hidden">
            <motion.h2
              initial={{ y: "100%" }}
              animate={inView ? { y: "0%" } : {}}
              transition={{ duration: 0.85, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif font-black text-white leading-tight"
              style={{ fontSize: "clamp(32px, 5.5vw, 78px)" }}
            >
              What I build
              <span className="text-gradient italic"> for you</span>
            </motion.h2>
          </div>
        </div>

        {/* Editorial rows */}
        <div>
          {SERVICES.map((s, i) => (
            <motion.div
              key={s.number}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Top rule */}
              <div className="h-px bg-white/[0.07] mb-8" />

              <div className="flex gap-8 lg:gap-16 pb-12">
                {/* Number */}
                <span className="font-mono text-[11px] text-purple-500 tracking-[0.22em] shrink-0 pt-1 w-6">
                  {s.number}
                </span>

                {/* Content */}
                <div>
                  <h3
                    className="font-serif font-bold text-white leading-tight mb-3"
                    style={{ fontSize: "clamp(22px, 3.5vw, 46px)" }}
                  >
                    {s.title}
                  </h3>
                  <p className="text-gray-500 text-base leading-relaxed max-w-xl">
                    {s.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}

          {/* Bottom rule */}
          <div className="h-px bg-white/[0.07]" />
        </div>
      </div>
    </section>
  );
}
