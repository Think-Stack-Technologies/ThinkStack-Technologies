"use client";

import { useState } from "react";

export const ClientLogos = () => {
  const [statsActive, setStatsActive] = useState(false);

  return (
    <section className="py-8 md:py-12 bg-white relative overflow-hidden">
      <div className="w-full relative z-30">
        <div
          onClick={() => setStatsActive(!statsActive)}
          className={`cursor-pointer transition-colors duration-500 py-8 md:py-10 px-4 md:px-8 lg:px-16 flex flex-wrap xl:flex-nowrap justify-center xl:justify-around items-center gap-8 lg:gap-4 w-full ${
            statsActive ? 'bg-[#2563EB] text-white' : 'bg-white border-y border-[#F8FAFC] text-[#0F172A] shadow-sm'
          }`}
        >
          {/* Trusted By Avatars */}
          <div className="flex items-center gap-4 w-full lg:w-auto justify-center lg:justify-start">
            <div className="flex -space-x-3">
              <img src="https://randomuser.me/api/portraits/men/32.jpg" alt="User" className="w-10 h-10 rounded-full border-2 border-white shadow-sm" />
              <img src="https://randomuser.me/api/portraits/men/44.jpg" alt="User" className="w-10 h-10 rounded-full border-2 border-white shadow-sm" />
              <img src="https://randomuser.me/api/portraits/men/46.jpg" alt="User" className="w-10 h-10 rounded-full border-2 border-white shadow-sm" />
              <img src="https://randomuser.me/api/portraits/men/57.jpg" alt="User" className="w-10 h-10 rounded-full border-2 border-white shadow-sm" />
            </div>
            <div className="text-left leading-tight">
              <p className={`text-sm font-bold ${statsActive ? 'text-white' : 'text-[#0F172A]'}`}>Trusted by 20+ businesses</p>
              <p className={`text-sm font-medium ${statsActive ? 'text-[#F8FAFC]' : 'text-[#475569]'}`}>worldwide</p>
            </div>
          </div>
          
          <div className={`hidden lg:block w-px h-16 ${statsActive ? 'bg-white/20' : 'bg-[#F8FAFC]'}`}></div>

          {/* Stat 1 */}
          <div className="text-center w-[120px] lg:w-auto">
            <p className={`text-3xl md:text-4xl font-black tracking-tight mb-1 ${statsActive ? 'text-white' : 'text-[#0F172A]'}`}>12+</p>
            <p className={`text-[10px] md:text-xs uppercase tracking-[0.1em] font-bold ${statsActive ? 'text-[#F8FAFC]' : 'text-[#2563EB]'}`}>Apps & Web</p>
          </div>
          
          <div className={`hidden lg:block w-px h-16 ${statsActive ? 'bg-white/20' : 'bg-[#F8FAFC]'}`}></div>
          
          {/* Stat 2 */}
          <div className="text-center w-[120px] lg:w-auto">
            <p className={`text-3xl md:text-4xl font-black tracking-tight mb-1 ${statsActive ? 'text-white' : 'text-[#0F172A]'}`}>1.5K</p>
            <p className={`text-[10px] md:text-xs uppercase tracking-[0.1em] font-bold ${statsActive ? 'text-[#F8FAFC]' : 'text-[#2563EB]'}`}>Happy Clients</p>
          </div>
          
          <div className={`hidden lg:block w-px h-16 ${statsActive ? 'bg-white/20' : 'bg-[#F8FAFC]'}`}></div>
          
          {/* Stat 3 */}
          <div className="text-center w-[120px] lg:w-auto flex flex-col items-center">
            <div className="flex items-center gap-2 mb-1">
              <p className={`text-3xl md:text-4xl font-black tracking-tight ${statsActive ? 'text-white' : 'text-[#0F172A]'}`}>4.8</p>
              <span className="text-xl text-yellow-400 mb-1">★</span>
            </div>
            <p className={`text-[10px] md:text-xs uppercase tracking-[0.1em] font-bold ${statsActive ? 'text-[#F8FAFC]' : 'text-[#2563EB]'}`}>Playstore Rating</p>
          </div>
          
          <div className={`hidden lg:block w-px h-16 ${statsActive ? 'bg-white/20' : 'bg-[#F8FAFC]'}`}></div>
          
          {/* Stat 4 */}
          <div className="text-center w-[120px] lg:w-auto">
            <p className={`text-3xl md:text-4xl font-black tracking-tight mb-1 ${statsActive ? 'text-white' : 'text-[#0F172A]'}`}>2000+</p>
            <p className={`text-[10px] md:text-xs uppercase tracking-[0.1em] font-bold ${statsActive ? 'text-[#F8FAFC]' : 'text-[#2563EB]'}`}>Downloads</p>
          </div>
        </div>
      </div>
    </section>
  );
};
