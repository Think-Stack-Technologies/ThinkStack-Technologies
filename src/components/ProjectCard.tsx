"use client";

import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useState } from "react";

interface ProjectCardProps {
  title: string;
  category: string;
  image: string;
  description?: string;
  tags?: string[];
  features?: string[];
  link?: string;
  github?: string;
  color?: string;
}

export const ProjectCard = ({ title, category, image, description, tags = [], link, github, color }: ProjectCardProps) => {
  const [showWelcome, setShowWelcome] = useState(false);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (link && link !== "#") {
      e.preventDefault();
      setShowWelcome(true);
      setTimeout(() => {
        window.open(link, '_blank');
        setShowWelcome(false);
      }, 1500);
    }
  };

  const welcomeMessage = "Welcome to this website!";

  return (
    <motion.div
      whileHover={{ y: -8 }}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="bg-white border border-slate-100 shadow-md hover:shadow-2xl hover:shadow-blue-900/5 transition-shadow rounded-[1.5rem] overflow-hidden flex flex-col h-full group relative"
    >
      <AnimatePresence>
        {showWelcome && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className={`absolute inset-0 z-50 flex items-center justify-center bg-gradient-to-br ${color || 'from-blue-600 to-blue-800'}`}
          >
            <motion.p
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.1, type: "spring" }}
              className="text-white text-2xl font-bold text-center px-4"
            >
              {welcomeMessage}
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
      {/* Top: Image Container */}
      <div className="relative w-full aspect-video bg-slate-50 overflow-hidden border-b border-slate-100 flex items-center justify-center p-4">
        <div className="relative w-full h-full">
          <Image 
            src={image} 
            alt={title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-contain object-center transition-transform duration-700 group-hover:scale-105"
          />
        </div>
      </div>

      {/* Middle: Content */}
      <div className="p-6 md:p-8 flex flex-col flex-grow">
        <h3 className="text-2xl font-bold text-slate-900 mb-4 tracking-tight group-hover:text-blue-600 transition-colors">
          {title}
        </h3>

        {/* Tags */}
        {tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {tags.map((tag, i) => (
              <span 
                key={i} 
                className="px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-xs font-bold tracking-wide border border-blue-100/50"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Description */}
        <p className="text-slate-500 text-sm leading-relaxed mb-8 flex-grow">
          {description}
        </p>

        {/* Bottom: Links */}
        <div className="flex items-center gap-4 mt-auto pt-4 border-t border-slate-100">
          {link && link !== "#" && (
            <a 
              href={link} 
              target="_blank" 
              rel="noopener noreferrer" 
              onClick={handleLinkClick}
              className="text-blue-600 hover:text-blue-700 text-sm font-bold transition-colors inline-flex items-center gap-1 cursor-pointer"
            >
              Live Demo
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                <path fillRule="evenodd" d="M5.22 14.78a.75.75 0 001.06 0l7.22-7.22v5.69a.75.75 0 001.5 0v-7.5a.75.75 0 00-.75-.75h-7.5a.75.75 0 000 1.5h5.69l-7.22 7.22a.75.75 0 000 1.06z" clipRule="evenodd" />
              </svg>
            </a>
          )}
          {github && (
            <a 
              href={github} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-slate-600 hover:text-slate-900 text-sm font-bold transition-colors inline-flex items-center gap-1"
            >
              GitHub
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
};

