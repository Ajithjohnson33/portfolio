"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const ReactLogo = () => (
  <svg
    viewBox="-11.5 -10.23174 23 20.46348"
    xmlns="http://www.w3.org/2000/svg"
    className="w-16 h-16 md:w-24 md:h-24 text-[#00d8ff] animate-[spin_12s_linear_infinite]"
  >
    <circle cx="0" cy="0" r="2.05" fill="currentColor" />
    <g stroke="currentColor" strokeWidth="1" fill="none">
      <ellipse rx="11" ry="4.2" />
      <ellipse rx="11" ry="4.2" transform="rotate(60)" />
      <ellipse rx="11" ry="4.2" transform="rotate(120)" />
    </g>
  </svg>
);

export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center pt-24 pb-16 px-6 max-w-6xl mx-auto">
      <div className="max-w-4xl">
        <div className="flex items-center gap-4 md:gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <ReactLogo />
          </motion.div>
          <motion.p 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-zinc-600 dark:text-zinc-400 uppercase tracking-[0.2em] text-sm md:text-base font-semibold"
          >
            Ajith Johnson <br className="md:hidden" /> <span className="hidden md:inline">•</span> Global Frontend Specialist
          </motion.p>
        </div>
        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6 text-black dark:text-white"
        >
          Architecting Future-Ready <br className="hidden md:block"/>
          Enterprise Web Applications <br className="hidden md:block"/>
          For A Global Market.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="text-zinc-600 dark:text-zinc-400 max-w-2xl md:text-lg mb-10 leading-relaxed"
        >
          Delivering highly scalable, localized, and high-performance digital experiences optimized for rapid growth in European, Gulf, and Indian markets.
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <Link href="#contact" className="inline-block bg-black dark:bg-white text-white dark:text-black px-8 py-4 font-semibold hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors uppercase tracking-wider text-sm rounded-full shadow-lg">
            Schedule a meeting
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
