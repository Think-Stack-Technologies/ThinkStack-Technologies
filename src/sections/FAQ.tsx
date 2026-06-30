"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const FAQS = [
  {
    question: "What is the typical project cost?",
    answer: "Every project is unique. The cost depends entirely on the scope, features, and complexity of your application. However, we offer highly competitive, transparent pricing tailored to fit your specific business needs and budget.",
  },
  {
    question: "How long does a project timeline take?",
    answer: "Timelines vary based on project complexity. A basic MVP (Minimum Viable Product) can take 3-6 weeks, while large-scale enterprise systems might take several months. During the Discovery phase, we provide a precise and reliable timeline.",
  },
  {
    question: "What kind of support do you offer post-launch?",
    answer: "We don't just launch and leave. We provide comprehensive long-term support, regular security updates, server maintenance, and performance monitoring to ensure your product continues to run flawlessly as your user base grows.",
  },
  {
    question: "Which tech stack do you use?",
    answer: "We specialize in the absolute latest modern technologies to ensure maximum scalability. This includes React, Next.js, and TypeScript for the frontend; Node.js, Python, and PostgreSQL for the backend; and Flutter for highly responsive mobile apps.",
  },
  {
    question: "Do you provide maintenance after cost?",
    answer: "We offer structured SLA-based maintenance packages that include 24/7 monitoring, security patching, and iterative feature updates to ensure your product remains at peak performance long after initial deployment.",
  },
  {
    question: "Can you sign an NDA?",
    answer: "Certainly. We work with Fortune 500s and stealth startups alike. Privacy and technical security are foundational to our operations; we sign mutual NDAs before any deep technical discovery begins.",
  },
];

export const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-8 md:py-12 bg-slate-50 border-t border-slate-100 relative overflow-hidden">
      {/* Decorative Background Circles */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-blue-100/40 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-indigo-100/40 rounded-full blur-3xl translate-x-1/2 translate-y-1/2 pointer-events-none" />

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-12 relative z-10 max-w-6xl mx-auto">
          
          {/* Left Side: Text */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full"
          >
            <div className="inline-block bg-blue-50 text-blue-600 px-4 py-1.5 rounded-full text-sm font-bold tracking-wider uppercase mb-6 border border-blue-100 shadow-sm">
              Got Questions?
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-slate-900 mb-6 leading-tight">
              Frequently Asked <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Questions</span>
            </h2>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              We know you might have doubts. Here are some of the most common questions our clients ask before starting a project with us.
            </p>
          </motion.div>

          {/* Right Side: Accordion */}
          <div className="w-full">
            <div className="space-y-4">
              {FAQS.map((faq, index) => {
                const isOpen = openIndex === index;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className={`border border-slate-200 rounded-2xl overflow-hidden bg-white shadow-sm transition-all duration-300 ${isOpen ? 'ring-2 ring-blue-500/20 shadow-md' : 'hover:border-slate-300 hover:shadow-md'}`}
                  >
                    <button
                      onClick={() => toggleFAQ(index)}
                      className="w-full flex items-center justify-between p-6 md:p-8 text-left focus:outline-none"
                    >
                      <span className={`text-lg md:text-xl font-bold pr-8 transition-colors duration-300 ${isOpen ? 'text-blue-600' : 'text-slate-800'}`}>
                        {faq.question}
                      </span>
                      <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center transition-colors duration-300 ${isOpen ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-500'}`}>
                        {isOpen ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                      </div>
                    </button>
                    
                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: "easeInOut" }}
                        >
                          <div className="p-6 md:p-8 pt-0 text-slate-600 leading-relaxed border-t border-slate-100 bg-slate-50/50">
                            {faq.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
