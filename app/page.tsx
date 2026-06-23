"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import Hero from "@/components/Hero";
import Education from "@/components/Education";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Footer from "@/components/Footer";

export default function Home() {
  const { scrollY } = useScroll();
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        setMousePosition({
          x: (e.clientX - rect.left) / rect.width,
          y: (e.clientY - rect.top) / rect.height,
        });
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const backgroundX = useTransform(scrollY, [0, 1000], [0, 50]);
  const backgroundY = useTransform(scrollY, [0, 1000], [0, -50]);

  return (
    <main ref={containerRef} className="relative min-h-[100dvh] md:min-h-screen overflow-x-hidden w-full">
      {/* Massive Blurred JKB Wolf Background - Static, no mouse tracking */}
      <motion.div
        style={{
          x: backgroundX,
          y: backgroundY,
        }}
        className="fixed inset-0 pointer-events-none opacity-15"
      >
        <div
          className="absolute inset-0 bg-cover bg-center blur-3xl scale-200 md:scale-300"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 600 600'%3E%3Cdefs%3E%3CradialGradient id='glow' cx='50%25' cy='50%25' r='50%25'%3E%3Cstop offset='0%25' stop-color='%23ffffff' stop-opacity='0.4'/%3E%3Cstop offset='100%25' stop-color='%23ffffff' stop-opacity='0'/%3E%3C/radialGradient%3E%3C/defs%3E%3Cpath d='M300 80 L420 180 L390 300 L480 420 L360 390 L300 510 L240 390 L120 420 L210 300 L180 180 Z' fill='url(%23glow)' stroke='%23ffffff' stroke-width='2' opacity='0.5'/%3E%3Ctext x='300' y='560' text-anchor='middle' font-size='72' fill='%23ffffff' font-family='monospace' opacity='0.6'%3EJKB%3C/text%3E%3Cline x1='120' y1='120' x2='120' y2='480' stroke='%23ffffff' stroke-width='6' opacity='0.3'/%3E%3Cline x1='480' y1='120' x2='480' y2='480' stroke='%23ffffff' stroke-width='6' opacity='0.3'/%3E%3C/svg%3E")`,
          }}
        />
      </motion.div>

      {/* Hero Section */}
      <section id="about" className="min-h-[100dvh] md:min-h-screen flex items-center justify-center relative px-4 md:px-6 w-full">
        <Hero />
      </section>

      {/* Education Section */}
      <section id="education" className="min-h-[40vh] md:min-h-[50vh] relative py-12 md:py-20 flex items-center justify-center px-4 md:px-6 w-full">
        <Education />
      </section>

      {/* Skills Section */}
      <section id="skills" className="min-h-[100dvh] md:min-h-screen relative py-12 md:py-20 px-4 md:px-6 w-full">
        <Skills />
      </section>

      {/* Projects Section */}
      <section id="projects" className="min-h-[100dvh] md:min-h-screen relative py-12 md:py-20 px-4 md:px-6 w-full">
        <Projects />
      </section>

      {/* Footer */}
      <Footer />
    </main>
  );
}
