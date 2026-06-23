"use client";

import { motion } from "framer-motion";
import { GraduationCap, Calendar } from "lucide-react";

export default function Education() {
  return (
    <div className="max-w-7xl mx-auto px-4 w-full">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-2xl mx-auto"
      >
        <div className="bg-gradient-to-br from-zinc-900 to-zinc-950 border border-zinc-800 rounded-2xl p-4 md:p-6 hover:border-zinc-700 transition-colors w-full">
          <div className="flex items-start gap-3 md:gap-4 flex-wrap">
            <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-zinc-800 flex items-center justify-center flex-shrink-0">
              <GraduationCap className="w-5 h-5 md:w-6 md:h-6 text-accent" />
            </div>
            
            <div className="flex-1">
              <h3 className="text-lg md:text-xl font-bold text-foreground mb-2">
                Bachelor of Technology in Information Technology
              </h3>
              
              <p className="text-sm md:text-base text-muted mb-2 md:mb-3">
                Viswajyothi College of Engineering and Technology
              </p>
              
              <div className="flex items-center gap-2 text-xs md:text-sm text-muted">
                <Calendar className="w-3 h-3 md:w-4 md:h-4" />
                <span>2022 - 2026</span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
