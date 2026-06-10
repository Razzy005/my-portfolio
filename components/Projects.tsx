"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const PROJECTS = [
  {
    id: "01",
    name: "Instagram DM Automation System",
    description:
      "Fully automated DM response system for Instagram and Facebook. Handles lead qualification, sends custom messages based on triggers, and pushes prospects into CRM workflows. Running 24/7 in production.",
    gradient: "linear-gradient(140deg, #1a0533 0%, #2d1060 45%, #0d1a48 100%)",
    screen:   "linear-gradient(140deg, #200840 0%, #2d1060 55%, #1a2060 100%)",
    accent: "#8b5cf6",
    url: "dm-automation.app",
  },
  {
    id: "02",
    name: "KSE Brand Lab Website",
    description:
      "Marketing and brand agency website for KSE Brand Lab, co-founded and built from the ground up. GSAP-powered animations, conversion-optimized layout, and mobile-first design. Live and growing.",
    gradient: "linear-gradient(140deg, #060e2a 0%, #0d2060 45%, #0a1430 100%)",
    screen:   "linear-gradient(140deg, #071230 0%, #0d2060 55%, #0d1a40 100%)",
    accent: "#3b82f6",
    url: "ksebrandlab.com",
  },
  {
    id: "03",
    name: "Email Automation System",
    description:
      "Automated email sequence builder that listens to webhooks, fires timed follow-up chains, and syncs with external CRMs. Built for high-volume lead nurturing without babysitting.",
    gradient: "linear-gradient(140deg, #0d0d28 0%, #1a0d44 45%, #2d1060 100%)",
    screen:   "linear-gradient(140deg, #120d2a 0%, #1a0d4e 55%, #2d1060 100%)",
    accent: "#a78bfa",
    url: "email-system.app",
  },
];

// Dot pattern for browser screen placeholder
const dotStyle = {
  backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.11) 1px, transparent 1px)",
  backgroundSize: "18px 18px",
} as const;

function BrowserMockup({ p }: { p: (typeof PROJECTS)[0] }) {
  return (
    <div
      className="w-full rounded-xl overflow-hidden border border-white/10 flex flex-col"
      style={{ height: 210 }}
    >
      {/* Chrome bar */}
      <div
        className="flex items-center gap-1.5 px-4 py-2.5 shrink-0 border-b border-white/[0.07]"
        style={{ background: "#0d0d22" }}
      >
        <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
        <div
          className="flex-1 mx-3 rounded flex items-center gap-2 px-3 py-1"
          style={{ background: "rgba(255,255,255,0.04)" }}
        >
          <span className="font-mono text-[9px] text-white/20 tracking-wide">{p.url}</span>
        </div>
      </div>

      {/* Screen */}
      <div className="flex-1 relative" style={{ background: p.screen }}>
        <div className="absolute inset-0" style={dotStyle} />
        <div className="absolute inset-0 p-4 flex flex-col gap-3">
          {/* Fake nav */}
          <div className="flex items-center justify-between">
            <div className="h-1.5 w-12 rounded-full" style={{ background: "rgba(255,255,255,0.2)" }} />
            <div className="flex gap-2">
              {[1, 2, 3].map((n) => (
                <div key={n} className="h-1.5 w-7 rounded-full" style={{ background: "rgba(255,255,255,0.07)" }} />
              ))}
            </div>
            <div className="h-5 w-14 rounded-full" style={{ background: `${p.accent}a0` }} />
          </div>
          {/* Fake hero content */}
          <div className="flex-1 flex flex-col justify-center gap-2">
            <div className="h-3 w-40 rounded-full" style={{ background: `${p.accent}75` }} />
            <div className="h-2 w-56 rounded-full" style={{ background: "rgba(255,255,255,0.1)" }} />
            <div className="h-2 w-44 rounded-full" style={{ background: "rgba(255,255,255,0.06)" }} />
            <div className="h-7 w-20 rounded-lg mt-1" style={{ background: p.accent, opacity: 0.85 }} />
          </div>
        </div>
      </div>
    </div>
  );
}

function ProjectCard({
  project, index, inView,
}: {
  project: (typeof PROJECTS)[0];
  index: number;
  inView: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 44 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.85, delay: index * 0.14, ease: [0.22, 1, 0.36, 1] }}
      className="group rounded-2xl border border-white/[0.06] bg-[#09091d] overflow-hidden hover:border-purple-500/25 transition-colors duration-500"
      data-cursor-hover
    >
      {/* Browser frame */}
      <div className="p-5 pb-0">
        <BrowserMockup p={project} />
      </div>

      {/* Info */}
      <div className="p-7 pt-5">
        {/* Live badge */}
        <div className="flex items-center gap-2 mb-4">
          <span className="relative flex h-2 w-2">
            <span
              className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"
              style={{ animation: "live-ping 1.4s ease-out infinite" }}
            />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          <span className="font-mono text-emerald-400 text-[10px] tracking-[0.22em] uppercase">Live</span>
        </div>

        <h3 className="font-serif font-bold text-white text-lg leading-tight mb-3">
          {project.name}
        </h3>

        <p className="text-gray-500 text-sm leading-relaxed">
          {project.description}
        </p>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const ref    = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="projects" ref={ref} className="py-32 lg:py-44 px-6 lg:px-14 relative">
      {/* Ambient */}
      <div
        className="absolute right-0 top-0 w-[600px] h-[600px] pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(37,99,235,0.05) 0%, transparent 65%)",
          filter: "blur(80px)",
        }}
      />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-16">
          <motion.div
            initial={{ opacity: 0, x: -12 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-2.5 mb-6"
          >
            <span className="w-6 h-px bg-purple-500" />
            <span className="font-mono text-purple-400 text-[11px] tracking-[0.22em] uppercase">Selected Work</span>
          </motion.div>

          <div className="overflow-hidden">
            <motion.h2
              initial={{ y: "100%" }}
              animate={inView ? { y: "0%" } : {}}
              transition={{ duration: 0.85, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif font-black text-white leading-tight"
              style={{ fontSize: "clamp(32px, 5.5vw, 78px)" }}
            >
              Real work.
              <span className="text-gradient italic"> Shipped.</span>
            </motion.h2>
          </div>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-3 gap-5">
          {PROJECTS.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} inView={inView} />
          ))}
        </div>
      </div>
    </section>
  );
}
