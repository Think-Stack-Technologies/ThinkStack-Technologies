"use client";

import { motion } from "framer-motion";
import { Search, PenTool, Code, Rocket, CheckCircle2 } from "lucide-react";

const PROCESS_STEPS = [
  {
    id: "01",
    title: "Discovery & Strategy",
    description: "We dive deep into understanding your business, goals, and challenges. Through workshops and research, we craft a strategic roadmap.",
    icon: Search,
    gradient: "from-sky-400 to-blue-500",
    bullets: ["Business analysis", "Market research", "Technical planning"],
  },
  {
    id: "02",
    title: "Design & Prototyping",
    description: "Our design team creates beautiful, user-centric interfaces. We prototype and validate ideas before development begins.",
    icon: PenTool,
    gradient: "from-blue-400 to-indigo-500",
    bullets: ["Wireframing", "UI/UX design", "Interactive prototypes"],
  },
  {
    id: "03",
    title: "Development & Integration",
    description: "Expert developers build scalable, maintainable code. We integrate with your existing systems and third-party services.",
    icon: Code,
    gradient: "from-fuchsia-400 to-purple-500",
    bullets: ["Full-stack development", "API integration", "Quality assurance"],
  },
  {
    id: "04",
    title: "Testing & Deployment",
    description: "Rigorous testing ensures reliability. We deploy to production with zero downtime and provide ongoing support.",
    icon: Rocket,
    gradient: "from-purple-400 to-pink-500",
    bullets: ["Automated testing", "Performance optimization", "Continuous monitoring"],
  },
];

export const Process = () => {
  return (
    <section className="py-8 md:py-12 bg-white border-t border-slate-100 overflow-hidden relative">
      <div className="container mx-auto px-4 md:px-8 max-w-5xl">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16 md:mb-24"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-[#0F172A] mb-4">
            Our Development Process
          </h2>
          <p className="text-base md:text-lg text-slate-500">
            A proven methodology that ensures success at every stage. We combine agile practices with strategic planning.
          </p>
        </motion.div>

        {/* Process Steps */}
        <div className="relative">
          {/* Vertical Connecting Line */}
          <div className="absolute left-6 md:left-[39px] top-4 bottom-4 w-0.5 bg-gradient-to-b from-blue-100 via-indigo-100 to-transparent z-0" />

          <div className="space-y-12 md:space-y-16">
            {PROCESS_STEPS.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.id}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="relative z-10 flex flex-col md:flex-row gap-6 md:gap-12 group"
                >
                  {/* Number Circle */}
                  <div className="flex-shrink-0 relative">
                    <div className={`w-12 h-12 md:w-20 md:h-20 rounded-full bg-gradient-to-br ${step.gradient} flex items-center justify-center text-white font-bold text-lg md:text-2xl shadow-lg relative z-10`}>
                      {step.id}
                    </div>
                    {/* Animated vertical line segment on hover */}
                    <div className="hidden md:block absolute top-20 left-1/2 -translate-x-1/2 w-1 h-0 bg-gradient-to-b from-blue-500 to-purple-500 group-hover:h-32 transition-all duration-700 ease-out z-20" />
                  </div>

                  {/* Content Card */}
                  <div className="bg-white p-6 md:p-8 rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl hover:border-slate-300 transition-all duration-300 flex-1">
                    <div className="flex items-start gap-4 mb-4">
                      {/* Small Icon Square */}
                      <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${step.gradient} flex items-center justify-center text-white flex-shrink-0 mt-1`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-xl md:text-2xl font-bold text-slate-900 mb-2">{step.title}</h3>
                        <p className="text-slate-500 leading-relaxed text-sm md:text-base">
                          {step.description}
                        </p>
                      </div>
                    </div>

                    {/* Bullet Points */}
                    <div className="mt-6 pt-6 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {step.bullets.map((bullet, i) => (
                        <div key={i} className="flex items-center text-sm text-slate-500 font-medium">
                          <div className={`w-4 h-4 flex-shrink-0 mr-2 rounded-full flex items-center justify-center bg-gradient-to-br ${step.gradient} text-white`}>
                            <svg className="w-2.5 h-2.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                            </svg>
                          </div>
                          {bullet}
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* CTA Bottom */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mt-20 md:mt-28 relative rounded-[2.5rem] overflow-hidden"
        >
          {/* Background Gradients */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#0b1c30] via-[#1a2c42] to-[#3525cd]"></div>
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#4f46e5]/30 blur-[120px] rounded-full pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#39b8fd]/20 blur-[100px] rounded-full pointer-events-none"></div>
          
          <div className="relative z-10 px-6 py-16 md:py-20 text-center flex flex-col items-center border border-white/10 rounded-[2.5rem]">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="inline-block mb-4 bg-white/10 text-[#89ceff] px-4 py-1.5 rounded-full text-sm font-bold tracking-wider uppercase border border-white/10 backdrop-blur-sm"
            >
              Start Your Journey
            </motion.div>
            <motion.h3 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="text-3xl md:text-5xl font-extrabold text-white mb-6 leading-tight max-w-3xl"
            >
              Ready to build something <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#89ceff] to-white">Exceptional?</span>
            </motion.h3>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="text-lg md:text-xl text-slate-300 mb-10 max-w-2xl"
            >
              Let's discuss how our proven process can deliver excellence and scale your business to new heights.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
            >
              <a 
                href="#contact"
                className="group relative inline-flex items-center justify-center gap-3 bg-white text-[#3525cd] px-10 py-5 rounded-2xl font-bold text-lg hover:shadow-2xl hover:shadow-white/20 hover:scale-[1.02] active:scale-95 transition-all duration-300 overflow-hidden"
              >
                <span className="relative z-10">Schedule a Consultation</span>
                <div className="absolute inset-0 h-full w-full bg-gradient-to-r from-transparent via-blue-100 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></div>
              </a>
            </motion.div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};
