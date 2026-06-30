"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/Button";
import { ProjectCard } from "@/components/ProjectCard";
import { FEATURED_PROJECTS } from "@/constants";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export const Hero = () => {
  return (
    <section
      id="home"
      className="pt-24 pb-8 md:pt-28 md:pb-12 overflow-hidden bg-[#F8FAFC]"
    >
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2"
          >
            <div className="inline-flex items-center space-x-2 bg-blue-50 text-[#2563EB] px-4 py-2 rounded-full text-sm font-bold w-fit border border-blue-100 mb-8">
              <span>🚀</span>
              <span>WE BUILD DIGITAL SOLUTIONS</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-7xl font-extrabold text-[#0F172A] leading-[1.1] mb-6 tracking-tight">
              Digital Solutions That <br className="hidden lg:block"/>
              Drive <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2563EB] to-[#60A5FA]">Growth & Efficiency.</span>
            </h1>

            <p className="text-lg md:text-xl text-gray-600 mb-10 max-w-xl leading-relaxed">
              We architect high-performance mobile apps and scalable web platforms. Turn your complex ideas into intuitive, revenue-generating digital products.
            </p>

            <div className="flex flex-wrap gap-4 mt-8">
              <a href="#projects">
                <Button variant="primary" className="shadow-[0_0_25px_rgba(37,99,235,0.35)] px-8 py-3.5 text-base" icon>
                  Our Projects
                </Button>
              </a>
              <a href="#contact">
                <Button variant="secondary" className="px-8 py-3.5 text-base border-2 font-semibold" icon>
                  Get In Touch
                </Button>
              </a>
            </div>
          </motion.div>

          {/* Right Section: Static Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-full lg:w-1/2 flex justify-center relative"
          >
            {/* Background Blob */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[150%] max-w-[600px] bg-gradient-to-r from-blue-100/60 to-transparent rounded-[3rem] -rotate-6 z-0 blur-2xl" />
            
            <div className="relative z-10 w-full max-w-lg lg:max-w-2xl mt-8 lg:mt-0">
              <div className="relative w-full transition-transform hover:scale-[1.02] duration-500">
                <img
                  src="/images/hero-phones-new.png"
                  alt="Think Stack Applications"
                  className="w-full h-auto object-contain object-center drop-shadow-2xl"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
      
      <style dangerouslySetInnerHTML={{__html: `
        .hero-phone-swiper .swiper-pagination {
          bottom: 15px !important;
        }
        .hero-phone-swiper .swiper-pagination-bullet {
          background: #CBD5E1;
          opacity: 1;
          width: 6px;
          height: 6px;
          transition: all 0.3s;
        }
        .hero-phone-swiper .swiper-pagination-bullet-active {
          background: #2563EB;
          width: 16px;
          border-radius: 4px;
        }
      `}} />
    </section>
  );
};
