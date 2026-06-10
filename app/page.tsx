"use client";

import dynamic from "next/dynamic";
import Navigation from "@/components/Navigation";
import SectionTransition from "@/components/SectionTransition";

const Hero = dynamic(() => import("@/components/Hero"), {
  loading: () => <section className="h-screen bg-[#060612]" />,
});
const About = dynamic(() => import("@/components/About"), {
  loading: () => <section className="min-h-screen bg-[#060612]" />,
});
const Services = dynamic(() => import("@/components/Services"), {
  loading: () => <section className="py-40 bg-[#060612]" />,
});
const Projects = dynamic(() => import("@/components/Projects"), {
  loading: () => <section className="py-40 bg-[#060612]" />,
});
const Contact = dynamic(() => import("@/components/Contact"), {
  loading: () => <section className="min-h-screen bg-[#060612]" />,
});
const Footer = dynamic(() => import("@/components/Footer"));

const Divider = () => (
  <div className="h-px bg-white/[0.04] mx-6 lg:mx-14" />
);

export default function Home() {
  return (
    <main className="overflow-x-hidden">
      <SectionTransition />
      <Navigation />
      <Hero />
      <Divider />
      <About />
      <Divider />
      <Services />
      <Divider />
      <Projects />
      <Contact />
      <Footer />
    </main>
  );
}
