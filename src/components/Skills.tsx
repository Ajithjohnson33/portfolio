"use client";

import { motion } from "framer-motion";

const skills = [
  "React.js", "Next.js", "Vue.js", "TypeScript", "Redux",
  "JavaScript (ES6+)", "HTML5 & CSS3", "REST API Integration",
  "Responsive Web Design", "Git & Version Control",
  "Component-Based Architecture", "Agile / Scrum",
  "Tailwind CSS", "Testing Tools (Jest)"
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6 max-w-6xl mx-auto border-t border-zinc-200 dark:border-zinc-900 transition-colors">
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-zinc-500 dark:text-zinc-400 uppercase tracking-[0.2em] mb-12 text-sm font-semibold"
      >
        Technologies
      </motion.p>

      <div className="flex flex-wrap gap-4">
        {skills.map((skill, index) => (
          <motion.div
            key={skill}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
            className="px-6 py-4 bg-zinc-100 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 rounded-full text-zinc-700 dark:text-zinc-300 text-sm md:text-base font-medium hover:border-zinc-400 dark:hover:border-zinc-600 transition-colors shadow-sm dark:shadow-none"
          >
            {skill}
          </motion.div>
        ))}
      </div>
    </section>
  );
}
