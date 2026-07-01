"use client";

import { motion } from "framer-motion";
import { ReviewCard } from "@/components/ReviewCard";
import { REVIEWS } from "@/constants";

export const Reviews = () => {
  return (
    <section id="reviews" className="py-20 md:py-28 bg-slate-50 border-t border-slate-100 overflow-hidden relative">
      <div className="container mx-auto px-4 md:px-8 mb-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto"
        >
          <div className="inline-block bg-green-50 text-green-600 px-3 py-1 rounded-full text-sm font-bold tracking-wider uppercase mb-4 border border-green-100">
            User Feedback
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-[#0F172A] mb-6">
            Loved by Thousands
          </h2>
          <p className="text-lg text-slate-600">
            See what shopkeepers, merchants, and small business owners are saying about the ThinkStack apps they use every day.
          </p>
        </motion.div>
      </div>

      {/* Infinite Marquee Slider (Desktop) */}
      <div className="hidden md:flex py-8 relative overflow-hidden pb-10">
        <motion.div
          className="flex gap-8 whitespace-nowrap px-4"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            repeat: Infinity,
            ease: "linear",
            duration: 40, // adjust speed here
          }}
        >
          {/* Render the reviews twice to create a seamless infinite loop */}
          {[...REVIEWS, ...REVIEWS].map((review, index) => (
            <div 
              key={`${review.id}-${index}`} 
              className="w-[350px] md:w-[450px] lg:w-[500px] shrink-0 whitespace-normal"
            >
              <ReviewCard {...review} />
            </div>
          ))}
        </motion.div>
      </div>

      {/* Swipeable Slider (Mobile) */}
      <div className="flex md:hidden py-8 px-4 gap-4 overflow-x-auto snap-x snap-mandatory pb-10 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:'none'] [scrollbar-width:'none']">
        {REVIEWS.map((review, index) => (
          <div 
            key={`${review.id}-mobile-${index}`} 
            className="w-[85vw] shrink-0 whitespace-normal snap-center"
          >
            <ReviewCard {...review} />
          </div>
        ))}
      </div>
    </section>
  );
};
