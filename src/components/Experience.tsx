"use client";

import { motion } from "framer-motion";

const experiences = [
  {
    id: "01",
    company: "Eloit Innovations",
    role: "Senior Frontend Engineer",
    period: "08/2023 - Present",
    location: "Global Remote / Kochi, India",
    description: [
      "Architected enterprise-grade ERP solutions using Next.js, React, and ASP.NET Core, scaling platform infrastructure to handle high-concurrency traffic for international educational institutions.",
      "Engineered a dynamic, multi-tenant Next.js ecosystem serving hundreds of institutional websites with seamless internationalization and 99.9% uptime architecture.",
      "Implemented zero-trust security architecture and centralized permission hook systems, reducing authorization vulnerabilities by 40% and ensuring stringent compliance with enterprise data standards.",
      "Spearheaded 2026-ready engineering best practices, mentoring cross-functional distributed teams to accelerate global market feature delivery."
    ]
  },
  {
    id: "02",
    company: "NeST Digital",
    role: "Frontend Developer",
    period: "06/2022 - 07/2023",
    location: "India",
    description: [
      "Spearheaded critical React.js and Vue.js product migrations, accelerating global rendering pipelines by 30% to meet demanding B2B SLA requirements.",
      "Developed highly modular, accessible (WCAG 2.1) UI component libraries, slashing development cycles by 25% for subsequent multinational enterprise product launches.",
      "Collaborated extensively with international stakeholders to define scalable RESTful API contracts, optimizing data synchronization latency across global client networks."
    ]
  },
  {
    id: "03",
    company: "UST",
    role: "Frontend Developer",
    period: "12/2021 - 06/2022",
    location: "India",
    description: [
      "Developed interactive SaaS features and responsive UI architectures using modern JavaScript (ES6+), establishing premium usability standards that cut customer UI bug reports by 20%.",
      "Streamlined global frontend-backend integrations during agile sprints, accelerating high-priority feature delivery for key international accounts.",
      "Mastered and rapidly applied core architectural patterns within a full-stack .NET and React.js environment to decisively improve maintainability and deployment reliability."
    ]
  },
  {
    id: "04",
    company: "Reflections Info System",
    role: "Software Engineer Intern",
    period: "2021",
    location: "India",
    description: [
      "Supported core development and automated testing of frontend modules; comprehensively mastered enterprise web delivery workflows, Git version control, and global team collaboration dynamics."
    ]
  }
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6 max-w-6xl mx-auto border-t border-zinc-200 dark:border-zinc-900 transition-colors">
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-zinc-500 dark:text-zinc-400 uppercase tracking-[0.2em] mb-16 text-sm font-semibold"
      >
        Global Experience
      </motion.p>

      <div className="flex flex-col gap-24">
        {experiences.map((exp, index) => (
          <motion.div
            key={exp.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex flex-col md:flex-row gap-8 md:gap-16"
          >
            <div className="text-zinc-300 dark:text-zinc-500 text-6xl md:text-8xl font-black md:opacity-20 hidden md:block select-none">
              {exp.id}
            </div>
            <div className="flex-1">
              <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-4 gap-2">
                <h3 className="text-2xl md:text-4xl font-bold text-black dark:text-white tracking-tight">{exp.company}</h3>
                <span className="text-zinc-500 dark:text-zinc-400 font-medium whitespace-nowrap">{exp.period}</span>
              </div>
              <p className="text-base md:text-lg text-zinc-700 dark:text-zinc-300 font-medium mb-6 uppercase tracking-wider text-sm">{exp.role} • {exp.location}</p>
              <ul className="space-y-4">
                {exp.description.map((desc, i) => (
                  <li key={i} className="text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-4xl text-[15px] md:text-base">
                    {desc}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
