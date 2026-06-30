"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ABOUT_STATS } from "@/constants";
import { Layers, Zap, Code2, Terminal, ShieldCheck } from "lucide-react";

const HIGHLIGHTS = [
  { text: "Scalable Architecture", icon: Layers, color: "text-blue-600", bg: "bg-blue-50", border: "border-blue-100" },
  { text: "Fast Delivery", icon: Zap, color: "text-amber-500", bg: "bg-amber-50", border: "border-amber-100" },
  { text: "Modern Tech Stack", icon: Code2, color: "text-purple-600", bg: "bg-purple-50", border: "border-purple-100" },
  { text: "Clean Code", icon: Terminal, color: "text-emerald-600", bg: "bg-emerald-50", border: "border-emerald-100" },
  { text: "Long-Term Support", icon: ShieldCheck, color: "text-rose-600", bg: "bg-rose-50", border: "border-rose-100" },
];

export const About = () => {
  return (
    <section id="about" className="py-8 md:py-12 bg-white overflow-hidden relative">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16 xl:gap-24">
          
          {/* Left Side: Modern Image Layout */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2 relative"
          >
            {/* Decorative Background Elements */}
            <div className="absolute -inset-4 bg-gradient-to-tr from-blue-50 to-indigo-50 rounded-[2.5rem] transform -rotate-3 z-0" />
            <div className="absolute -inset-4 bg-gradient-to-tr from-slate-100 to-white rounded-[2.5rem] transform rotate-3 z-0 border border-slate-100" />
            
            <div className="relative w-full aspect-square md:aspect-[4/3] rounded-[2rem] overflow-hidden bg-slate-50 border border-slate-200 shadow-2xl z-10 group">
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <Image
                src="/images/2.png"
                alt="Think Stack Technologies Team"
                fill
                className="object-cover transform group-hover:scale-105 transition-transform duration-700 ease-in-out"
              />
            </div>
            
            {/* Floating Badge */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute -bottom-6 -right-6 z-20 bg-white p-4 rounded-2xl shadow-xl border border-slate-100 flex items-center gap-4"
            >
              <div className="w-12 h-12 bg-green-50 rounded-full flex items-center justify-center">
                <ShieldCheck className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-slate-500 font-medium">Trusted by</p>
                <p className="text-xl font-bold text-slate-900">100+ Clients</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Side: Content & Highlights */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-full lg:w-1/2"
          >
            <div className="inline-block bg-blue-50 text-blue-600 px-4 py-1.5 rounded-full text-sm font-bold tracking-wider uppercase mb-6 border border-blue-100">
              Why Us
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-slate-900 mb-6 leading-tight">
              Why Choose <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Think Stack?</span>
            </h2>
            <p className="text-lg text-slate-600 mb-10 leading-relaxed">
              We don't just write code; we engineer premium digital experiences. Partner with us to build robust, future-proof applications that scale with your ambitious vision.
            </p>

            {/* Custom Highlights Grid */}
            <div className="flex flex-wrap gap-3 mb-12">
              {HIGHLIGHTS.map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.div 
                    key={index} 
                    whileHover={{ scale: 1.05 }}
                    className={`flex items-center gap-3 px-5 py-3 rounded-xl border ${item.bg} ${item.border} shadow-sm cursor-default transition-all`}
                  >
                    <Icon className={`w-5 h-5 ${item.color}`} />
                    <span className="font-bold text-slate-800 tracking-tight">{item.text}</span>
                  </motion.div>
                );
              })}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-10 border-t border-slate-100">
              {ABOUT_STATS.map((stat, index) => (
                <div key={index} className="group">
                  <div className="text-3xl font-black text-slate-900 mb-1 group-hover:text-blue-600 transition-colors">
                    {stat.value}
                  </div>
                  <div className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
