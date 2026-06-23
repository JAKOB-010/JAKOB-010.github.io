"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Mail } from "lucide-react";

export default function Footer() {
  const socialLinks = [
    {
      name: "GitHub",
      href: "https://github.com/JAKOB-010",
      icon: Github,
      external: true,
    },
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/in/jacob-saji001/",
      icon: Linkedin,
      external: true,
    },
    {
      name: "Email",
      href: "mailto:sajijacob424@gmail.com",
      icon: Mail,
      external: false,
    },
  ];

  return (
    <footer className="py-12 md:py-16 px-4 w-full">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-center items-center gap-6 md:gap-12 flex-wrap">
          {socialLinks.map((link) => (
            <motion.a
              key={link.name}
              href={link.href}
              target={link.external ? "_blank" : undefined}
              rel={link.external ? "noopener noreferrer" : undefined}
              whileHover={{ scale: 1.2, y: -5 }}
              whileTap={{ scale: 0.95 }}
              className="relative group"
            >
              <div className="w-14 h-14 md:w-12 md:h-12 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center group-hover:border-accent transition-colors">
                <link.icon className="w-6 h-6 md:w-6 md:h-6 text-muted group-hover:text-accent transition-colors" />
              </div>
              
              {/* Hover Glow */}
              <motion.div
                className="absolute inset-0 rounded-full bg-accent/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity"
                animate={{
                  scale: [1, 1.2, 1],
                }}
                transition={{
                  duration: 1,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            </motion.a>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-center text-muted text-sm mt-8"
        >
          © 2024 Jakob. Built with passion.
        </motion.p>
      </div>
    </footer>
  );
}
