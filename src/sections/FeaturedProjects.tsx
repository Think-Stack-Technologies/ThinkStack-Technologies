"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ProjectCard } from "@/components/ProjectCard";
import { FEATURED_PROJECTS } from "@/constants";

const CATEGORIES = ["All", "Web", "App", "Tools", "Platform"];

export const FeaturedProjects = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects = FEATURED_PROJECTS.filter((project) => {
    if (activeCategory === "All") return true;
    
    // Map existing categories to our filter categories
    const projectCat = project.category.toLowerCase();
    const filterCat = activeCategory.toLowerCase();
    
    if (filterCat === "app" && (projectCat.includes("app") || projectCat.includes("game"))) return true;
    if (filterCat === "web" && projectCat.includes("website")) return true;
    if (filterCat === "tools" && projectCat.includes("management")) return true;
    if (filterCat === "platform" && projectCat.includes("platform")) return true;
    
    return false;
  });

  return (
    <section id="projects" className="py-16 md:py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4 md:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row justify-between items-end mb-8 gap-6"
        >
          <div>
            <div className="inline-block bg-blue-50 text-[#2563EB] px-3 py-1 rounded-md text-sm font-bold tracking-wider uppercase mb-4">
              Our Work
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-[#0F172A]">
              Featured Projects
            </h2>
          </div>
        </motion.div>

        {/* Filters */}
        <div className="flex flex-col items-center md:items-start mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-wrap gap-3"
          >
            {CATEGORIES.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-2 rounded-full text-sm font-semibold transition-all duration-300 border ${
                  activeCategory === category
                    ? "bg-[#2563EB] text-white border-[#2563EB]"
                    : "bg-white text-slate-700 border-[#2563EB]/30 hover:border-[#2563EB] hover:text-[#2563EB] hover:bg-blue-50"
                }`}
              >
                {category}
              </button>
            ))}
          </motion.div>
        </div>

        {/* Projects Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="h-full"
              >
                <ProjectCard
                  title={project.title}
                  category={project.category}
                  image={project.image}
                  description={project.description}
                  tags={project.tags}
                  link={project.link}
                  github={project.github}
                  color={project.color}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
        
        {filteredProjects.length === 0 && (
          <div className="text-center text-zinc-500 py-12">
            No projects found for this category.
          </div>
        )}
      </div>
    </section>
  );
};
