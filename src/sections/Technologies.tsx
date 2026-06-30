"use client";

import { motion } from "framer-motion";

const TECH_STACK = [
  {
    name: "Next.js",
    icon: (
      <img 
        src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg" 
        alt="Next.js" 
        className="w-12 h-12 md:w-16 md:h-16 invert"
      />
    ),
  },
  {
    name: "React",
    icon: (
      <img 
        src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" 
        alt="React" 
        className="w-12 h-12 md:w-16 md:h-16"
      />
    ),
  },
  {
    name: "TypeScript",
    icon: (
      <img 
        src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg" 
        alt="TypeScript" 
        className="w-12 h-12 md:w-16 md:h-16"
      />
    ),
  },
  {
    name: "Node.js",
    icon: (
      <img 
        src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original-wordmark.svg" 
        alt="Node.js" 
        className="w-12 h-12 md:w-16 md:h-16"
      />
    ),
  },
  {
    name: "MongoDB",
    icon: (
      <img 
        src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg" 
        alt="MongoDB" 
        className="w-12 h-12 md:w-16 md:h-16"
      />
    ),
  },
  {
    name: "Python",
    icon: (
      <img 
        src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg" 
        alt="Python" 
        className="w-12 h-12 md:w-16 md:h-16"
      />
    ),
  },
  {
    name: "Flutter",
    icon: (
      <img 
        src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/flutter/flutter-original.svg" 
        alt="Flutter" 
        className="w-12 h-12 md:w-16 md:h-16"
      />
    ),
  },
  {
    name: "PostgreSQL",
    icon: (
      <img 
        src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg" 
        alt="PostgreSQL" 
        className="w-12 h-12 md:w-16 md:h-16"
      />
    ),
  },
];

export const Technologies = () => {
  return (
    <section className="py-8 md:py-12 bg-[#0B1121] border-t border-slate-800 overflow-hidden relative">
      <div className="container mx-auto px-4 md:px-8 mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto"
        >
          <div className="inline-block bg-blue-500/10 text-blue-400 px-3 py-1 rounded-full text-sm font-bold tracking-wider uppercase mb-4 border border-blue-500/20">
            Powered By
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-white mb-6">
            Technologies We Use
          </h2>
          <p className="text-slate-400 text-lg md:text-xl">
            We build robust, scalable, and enterprise-grade solutions using industry-leading modern technologies.
          </p>
        </motion.div>
      </div>

      {/* Infinite Marquee Slider for Logos */}
      <div className="w-full relative overflow-hidden flex py-6">
        {/* Left/Right Gradients for smooth fade out effect (Dark Mode) */}
        <div className="absolute top-0 left-0 w-32 md:w-64 h-full bg-gradient-to-r from-[#0B1121] to-transparent z-10 pointer-events-none" />
        <div className="absolute top-0 right-0 w-32 md:w-64 h-full bg-gradient-to-l from-[#0B1121] to-transparent z-10 pointer-events-none" />

        <motion.div
          className="flex gap-16 md:gap-28 items-center whitespace-nowrap px-8"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            repeat: Infinity,
            ease: "linear",
            duration: 35, // Scrolling speed
          }}
        >
          {/* Render the tech stack twice for seamless looping */}
          {[...TECH_STACK, ...TECH_STACK].map((tech, index) => (
            <div 
              key={`${tech.name}-${index}`} 
              className="flex items-center gap-5 group transition-transform duration-300 hover:scale-110"
            >
              {tech.icon}
              <span className="text-2xl md:text-3xl font-bold text-slate-200 tracking-tight group-hover:text-white transition-colors">{tech.name}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
