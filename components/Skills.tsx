"use client";

import { motion } from "framer-motion";
import { 
  SiPython, 
  SiJavascript, 
  SiKotlin, 
  SiDart, 
  SiHtml5, 
  SiCss, 
  SiReact, 
  SiTailwindcss, 
  SiFlutter, 
  SiFirebase, 
  SiGithub, 
  SiGit 
} from "react-icons/si";
import { FaJava, FaAndroid, FaCode } from "react-icons/fa";

const skills = [
  // Languages
  { name: "C++", icon: FaCode, color: "#00599C" },
  { name: "Python", icon: SiPython, color: "#3776AB" },
  { name: "Java", icon: FaJava, color: "#5382A1" },
  { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
  { name: "Kotlin", icon: SiKotlin, color: "#7F52FF" },
  { name: "Dart", icon: SiDart, color: "#0175C2" },
  
  // Web & Frontend
  { name: "HTML5", icon: SiHtml5, color: "#E34F26" },
  { name: "CSS3", icon: SiCss, color: "#1572B6" },
  { name: "React.js", icon: SiReact, color: "#61DAFB" },
  { name: "Next.js", icon: SiReact, color: "#FFFFFF" },
  { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
  
  // Mobile & App
  { name: "Flutter", icon: SiFlutter, color: "#02569B" },
  { name: "Jetpack Compose", icon: FaAndroid, color: "#3DDC84" },
  
  // Backend & Tools
  { name: "Firebase", icon: SiFirebase, color: "#FFCA28" },
  { name: "GitHub", icon: SiGithub, color: "#FFFFFF" },
  { name: "Git", icon: SiGit, color: "#F05032" },
];

function SkillCard({ skill, index }: { skill: typeof skills[0]; index: number }) {
  const Icon = skill.icon;
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      whileHover={{ 
        scale: 1.05, 
        y: -5,
        boxShadow: `0 0 20px ${skill.color}40`,
        borderColor: skill.color,
      }}
      className="relative group bg-gradient-to-br from-zinc-900 to-zinc-950 border border-zinc-800 rounded-2xl p-4 md:p-6 flex flex-col items-center justify-center gap-2 md:gap-3 transition-all duration-300"
    >
      <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl flex items-center justify-center bg-zinc-800">
        <Icon 
          className="w-5 h-5 md:w-6 md:h-6"
          style={{ color: skill.color }}
        />
      </div>
      <span className="text-xs md:text-sm font-medium text-muted group-hover:text-foreground transition-colors">
        {skill.name}
      </span>
    </motion.div>
  );
}

export default function Skills() {
  return (
    <div className="max-w-7xl mx-auto px-4">
      {/* Section Title */}
      <motion.h2
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-5xl md:text-7xl font-bold mb-16 text-center"
      >
        Skills
      </motion.h2>

      {/* Skills Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 max-w-6xl mx-auto w-full">
        {skills.map((skill, index) => (
          <SkillCard key={skill.name} skill={skill} index={index} />
        ))}
      </div>
    </div>
  );
}
