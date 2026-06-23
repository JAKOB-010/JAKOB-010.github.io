"use client";

import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";
import { Download, Check } from "lucide-react";

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadProgress, setDownloadProgress] = useState(0);

  const y = useTransform(scrollY, [0, 500], [0, 200]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);
  const scale = useTransform(scrollY, [0, 500], [1, 0.8]);

  const handleDownload = () => {
    setIsDownloading(true);
    setDownloadProgress(0);
    
    const interval = setInterval(() => {
      setDownloadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setIsDownloading(false), 500);
          return 100;
        }
        return prev + 10;
      });
    }, 100);
  };

  return (
    <motion.div
      ref={ref}
      style={{ y, opacity, scale }}
      className="flex flex-col items-center justify-center text-center px-4 md:px-6 pb-24 md:pb-32 max-w-4xl mx-auto pt-16 md:pt-20 w-full"
    >
      {/* Greeting */}
      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="text-4xl md:text-8xl font-bold mb-4 tracking-tight"
      >
        Hi i am Jakob
      </motion.h1>

      {/* Subtitle with tech-blue glow */}
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="text-lg md:text-3xl font-sans mb-6 md:mb-8 relative"
      >
        <span className="relative">
          Software Engineer
          <motion.span
            className="absolute inset-0 bg-accent/20 blur-xl -z-10"
            animate={{
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </span>
      </motion.h2>

      {/* About Me Paragraph */}
      <motion.p
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="text-lg md:text-xl text-muted leading-relaxed mb-12 max-w-2xl"
      >
        I'm a software engineer who loves building things from the ground up. Whether I'm coding native mobile apps, designing sleek websites, or tinkering with embedded hardware, I enjoy turning complex problems into clean, seamless experiences. I build real-world solutions—from the circuit board to the cloud.
      </motion.p>

      {/* Download Resume Button */}
      <motion.a
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.8 }}
        href="/Jacob_P_Saji_Resume.pdf"
        download="Jacob_P_Saji_Resume.pdf"
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleDownload}
        className="relative px-8 py-4 bg-zinc-900 border border-zinc-700 rounded-full text-foreground font-medium overflow-hidden group inline-flex items-center gap-2"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        {/* Hover Glow Effect */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 blur-xl"
          initial={{ opacity: 0, scale: 0.8 }}
          whileHover={{ opacity: 1, scale: 1.2 }}
          transition={{ duration: 0.3 }}
        />
        
        {/* Progress Bar */}
        <AnimatePresence>
          {isDownloading && (
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${downloadProgress}%` }}
              exit={{ opacity: 0 }}
              className="absolute bottom-0 left-0 h-1 bg-accent"
              transition={{ duration: 0.1 }}
            />
          )}
        </AnimatePresence>

        {/* Button Content */}
        <div className="relative flex items-center gap-2">
          <AnimatePresence mode="wait">
            {isDownloading ? (
              <motion.div
                key="downloading"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="flex items-center gap-2"
              >
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                >
                  <Download className="w-4 h-4" />
                </motion.div>
                <span>Downloading... {downloadProgress}%</span>
              </motion.div>
            ) : downloadProgress === 100 ? (
              <motion.div
                key="complete"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="flex items-center gap-2 text-accent"
              >
                <Check className="w-4 h-4" />
                <span>Downloaded!</span>
              </motion.div>
            ) : (
              <motion.div
                key="default"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="flex items-center gap-2"
              >
                <Download className="w-4 h-4" />
                <span>Download Resume</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.a>

      {/* Scroll indicator - Part of content block */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1 }}
        className="mt-16"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-6 h-10 border-2 border-muted rounded-full flex justify-center pt-2"
        >
          <motion.div
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1 h-3 bg-accent rounded-full"
          />
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
