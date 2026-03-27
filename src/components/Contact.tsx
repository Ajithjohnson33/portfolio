"use client";

import { motion } from "framer-motion";
import { Mail, MapPin, Phone, Linkedin } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6 max-w-6xl mx-auto border-t border-zinc-200 dark:border-zinc-900 transition-colors">
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-zinc-500 dark:text-zinc-400 uppercase tracking-[0.2em] mb-12 text-sm font-semibold"
      >
        Contact
      </motion.p>

      <motion.h2 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="text-5xl md:text-7xl font-bold text-black dark:text-white mb-16 tracking-tight leading-tight max-w-4xl"
      >
        Let&apos;s Build Something Extraordinary Together.
      </motion.h2>

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
      >
        <a href="mailto:ajithjohnson33@gmail.com" className="flex flex-col gap-4 group">
          <div className="w-12 h-12 bg-zinc-100 dark:bg-zinc-900 rounded-full flex items-center justify-center group-hover:bg-black group-hover:text-white dark:group-hover:bg-white dark:group-hover:text-black transition-colors text-zinc-600 dark:text-zinc-400">
            <Mail size={20} />
          </div>
          <div>
            <p className="text-zinc-500 text-sm mb-1 uppercase tracking-wider">Email</p>
            <p className="text-zinc-800 dark:text-zinc-200 font-medium break-all">ajithjohnson33@gmail.com</p>
          </div>
        </a>

        <a href="tel:+919846693624" className="flex flex-col gap-4 group">
          <div className="w-12 h-12 bg-zinc-100 dark:bg-zinc-900 rounded-full flex items-center justify-center group-hover:bg-black group-hover:text-white dark:group-hover:bg-white dark:group-hover:text-black transition-colors text-zinc-600 dark:text-zinc-400">
            <Phone size={20} />
          </div>
          <div>
            <p className="text-zinc-500 text-sm mb-1 uppercase tracking-wider">Phone</p>
            <p className="text-zinc-800 dark:text-zinc-200 font-medium">+91 9846693624</p>
          </div>
        </a>

        <a href="https://linkedin.com/in/ajithjohnson33" target="_blank" rel="noopener noreferrer" className="flex flex-col gap-4 group">
          <div className="w-12 h-12 bg-zinc-100 dark:bg-zinc-900 rounded-full flex items-center justify-center group-hover:bg-black group-hover:text-white dark:group-hover:bg-white dark:group-hover:text-black transition-colors text-zinc-600 dark:text-zinc-400">
            <Linkedin size={20} />
          </div>
          <div>
            <p className="text-zinc-500 text-sm mb-1 uppercase tracking-wider">LinkedIn</p>
            <p className="text-zinc-800 dark:text-zinc-200 font-medium">/in/ajithjohnson33</p>
          </div>
        </a>

        <div className="flex flex-col gap-4">
          <div className="w-12 h-12 bg-zinc-100 dark:bg-zinc-900 rounded-full flex items-center justify-center text-zinc-600 dark:text-zinc-400">
            <MapPin size={20} />
          </div>
          <div>
            <p className="text-zinc-500 text-sm mb-1 uppercase tracking-wider">Location</p>
            <p className="text-zinc-800 dark:text-zinc-200 font-medium">Kochi, Kerala, India</p>
          </div>
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.5 }}
        className="mt-32 pt-8 border-t border-zinc-200 dark:border-zinc-900 flex flex-col md:flex-row justify-between items-center gap-4 text-zinc-500 text-sm transition-colors"
      >
        <p>© {new Date().getFullYear()} Ajith Johnson. All rights reserved.</p>
        <p>Built with Next.js & Tailwind</p>
      </motion.div>
    </section>
  );
}
