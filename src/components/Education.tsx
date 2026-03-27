"use client";

import { motion } from "framer-motion";

export default function Education() {
  return (
    <section id="education" className="py-24 px-6 max-w-6xl mx-auto border-t border-zinc-200 dark:border-zinc-900 transition-colors">
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-zinc-500 dark:text-zinc-400 uppercase tracking-[0.2em] mb-16 text-sm font-semibold"
      >
        Education
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h3 className="text-3xl md:text-5xl font-bold text-black dark:text-white tracking-tight mb-4">
          Master of Computer Applications (MCA)
        </h3>
        <p className="text-xl text-zinc-600 dark:text-zinc-400 mb-2">SJCET Palai</p>
        <p className="text-zinc-500 font-medium">Graduated in 2021</p>
      </motion.div>
    </section>
  );
}
