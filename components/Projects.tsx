"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState, useEffect } from "react";

const projects = [
  {
    id: 1,
    name: "IndiaConnect",
    description: "Social platform connecting rural communities with digital resources",
    techStack: ["React", "Node.js", "Firebase", "MongoDB"],
    github: "https://github.com/JAKOB-010/IndiaConnect-Native-language-Translator",
  },
  {
    id: 2,
    name: "Xpense",
    description: "AI-powered expense tracking and financial insights application",
    techStack: ["Flutter", "Dart", "Firebase", "Gemini API"],
    github: "https://github.com/JAKOB-010/xpense-monthly-expense-monitoring-app",
  },
  {
    id: 3,
    name: "Gyro Glove",
    description: "Wearable IoT device with gesture recognition for hands-free control",
    techStack: ["C++", "ESP32", "Python", "Bluetooth"],
    github: "https://github.com/JAKOB-010/Gyro-Glove-Tremor-Stabilizer",
  },
  {
    id: 4,
    name: "Resumer AI",
    description: "ATS-friendly resume builder with modern templates and export options",
    techStack: ["Next.js", "TypeScript", "Tailwind", "PDFKit"],
    github: "https://github.com/JAKOB-010/Resumer-ai-resume-builder",
    liveSite: "https://resumer-ai-resume-builder.vercel.app",
  },
];

const codeSnippets = [
  "const init = () => {",
  "  console.log('Hello World');",
  "  return true;",
  "};",
  "import React from 'react';",
  "export default function App() {",
  "  return <div>Hello</div>;",
  "}",
  "async function fetchData() {",
  "  const res = await fetch('/api');",
  "  return res.json();",
  "}",
];

export default function Projects() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const [currentSnippet, setCurrentSnippet] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSnippet((prev) => (prev + 1) % codeSnippets.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 100, rotateX: 45 },
    visible: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  return (
    <div ref={ref} className="relative max-w-7xl mx-auto px-4 w-full">
      {/* Terminal Code Snippet Overlay */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-5">
        <motion.div
          key={currentSnippet}
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 50 }}
          transition={{ duration: 0.5 }}
          className="font-mono text-6xl md:text-8xl text-foreground"
          style={{
            position: "absolute",
            top: `${20 + currentSnippet * 10}%`,
            left: "10%",
          }}
        >
          {codeSnippets[currentSnippet]}
        </motion.div>
      </div>

      {/* Section Title */}
      <motion.h2
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-5xl md:text-7xl font-bold mb-16 text-center"
      >
        Projects
      </motion.h2>

      {/* Project Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 md:grid-cols-2 gap-8 perspective-1000 max-w-5xl mx-auto w-full"
      >
        {projects.map((project, index) => (
          <motion.div
            key={project.id}
            variants={cardVariants}
            className="group relative bg-gradient-to-br from-zinc-900 to-zinc-950 border border-zinc-800 rounded-2xl p-6 hover:border-accent transition-all duration-300 hover:shadow-2xl hover:shadow-accent/20"
            style={{
              transformStyle: "preserve-3d",
            }}
            whileHover={{ scale: 1.05, rotateX: 5, rotateY: 5 }}
          >
            {/* Project Icon Placeholder */}
            <div className="w-16 h-16 mb-4 rounded-xl bg-zinc-800 flex items-center justify-center group-hover:bg-accent/20 transition-colors">
              <svg
                className="w-8 h-8 text-foreground group-hover:text-accent transition-colors"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
                />
              </svg>
            </div>

            {/* Project Name */}
            <h3 className="text-xl md:text-2xl font-bold mb-2 md:mb-3 group-hover:text-accent transition-colors">
              {project.name}
            </h3>

            {/* Project Description */}
            <p className="text-sm md:text-base text-muted mb-3 md:mb-4">{project.description}</p>

            {/* Tech Stack */}
            <div className="flex flex-wrap gap-2 mb-3 md:mb-4">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-2 py-1 md:px-3 md:py-1 text-xs font-mono bg-zinc-800 rounded-full text-muted group-hover:bg-accent/20 group-hover:text-accent transition-colors"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* GitHub Link */}
            <div className="flex flex-wrap gap-2 md:gap-3">
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3 py-2 text-accent hover:text-accent/80 transition-colors text-sm font-medium"
              >
                <svg
                  className="w-4 h-4"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                </svg>
                View on GitHub
              </a>
              
              {project.liveSite && (
                <a
                  href={project.liveSite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3 py-2 text-accent hover:text-accent/80 transition-colors text-sm font-medium"
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                    />
                  </svg>
                  View Live
                </a>
              )}
            </div>

            {/* Hover Glow Effect */}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-accent/0 to-accent/0 group-hover:from-accent/10 group-hover:to-accent/5 transition-all duration-300 -z-10" />
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
