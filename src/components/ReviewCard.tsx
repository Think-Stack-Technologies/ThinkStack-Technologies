"use client";

import { motion } from "framer-motion";
import { useState } from "react";

interface ReviewCardProps {
  name: string;
  avatar?: string;
  initial: string;
  bgColor?: string;
  date: string;
  rating: number;
  text: string;
  helpfulCount: number;
  appName: string;
}

export const ReviewCard = ({
  name,
  avatar,
  initial,
  bgColor = "bg-slate-500",
  date,
  rating,
  text,
  helpfulCount,
  appName,
}: ReviewCardProps) => {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div 
      className="w-full h-full cursor-pointer [perspective:1000px]"
      onClick={() => setIsFlipped(!isFlipped)}
      onMouseEnter={() => setIsFlipped(true)}
      onMouseLeave={() => setIsFlipped(false)}
    >
      <div 
        className={`relative w-full h-full transition-transform duration-700 [transform-style:preserve-3d] shadow-sm rounded-2xl ${isFlipped ? '[transform:rotateY(180deg)]' : ''}`}
      >
        
        {/* Front Face */}
        <div className="w-full h-full [backface-visibility:hidden] bg-white p-6 rounded-2xl border border-slate-100 flex flex-col min-h-[300px]">
          {/* Header: Avatar, Name */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-4">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-xl overflow-hidden shrink-0 ${!avatar ? bgColor : "bg-slate-100"}`}>
                {avatar ? (
                  <img src={avatar} alt={name} className="w-full h-full object-cover" onError={(e) => (e.currentTarget.style.display = 'none')} />
                ) : (
                  initial
                )}
              </div>
              <div>
                <h4 className="font-semibold text-slate-900">{name}</h4>
                <span className="text-slate-500 text-sm">{date}</span>
              </div>
            </div>
            {/* Flip Icon Indicator */}
            <div className={`text-slate-300 transition-opacity ${isFlipped ? 'opacity-100' : 'opacity-50'}`}>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6" />
              </svg>
            </div>
          </div>

          {/* Review Text */}
          <p className="text-slate-700 leading-relaxed flex-grow">
            "{text}"
          </p>

          {/* Footer: Helpful Actions */}
          <div className="mt-6 pt-5 border-t border-slate-50">
            <p className="text-slate-500 text-sm mb-3">{helpfulCount} people found this review helpful</p>
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 text-sm text-slate-700">
              <span>Did you find this helpful?</span>
              <div className="flex gap-2">
                <button 
                  className="px-4 py-1.5 rounded-full border border-slate-200 hover:bg-slate-50 transition-colors font-medium"
                  onClick={(e) => e.stopPropagation()}
                >Yes</button>
                <button 
                  className="px-4 py-1.5 rounded-full border border-slate-200 hover:bg-slate-50 transition-colors font-medium"
                  onClick={(e) => e.stopPropagation()}
                >No</button>
              </div>
            </div>
          </div>
        </div>

        {/* Back Face */}
        <div className="absolute inset-0 w-full h-full [backface-visibility:hidden] [transform:rotateY(180deg)] bg-gradient-to-br from-slate-50 to-white p-6 rounded-2xl border border-slate-200 flex flex-col items-center justify-center text-center shadow-inner">
          <div className={`w-20 h-20 rounded-full flex items-center justify-center text-white font-bold text-4xl shadow-lg mb-6 transform scale-75 opacity-0 transition-all duration-500 delay-300 ${isFlipped ? 'scale-100 opacity-100' : ''} ${!avatar ? bgColor : "bg-slate-200"}`}>
            {avatar ? (
              <img src={avatar} alt={name} className="w-full h-full object-cover rounded-full" onError={(e) => (e.currentTarget.style.display = 'none')} />
            ) : (
              initial
            )}
          </div>
          
          <h3 className="text-2xl font-bold text-slate-900 mb-2">{name}</h3>
          <p className="text-md font-bold text-blue-600 mb-6 bg-blue-50 px-4 py-1.5 rounded-full border border-blue-100">{appName}</p>
          
          <div className="flex gap-1 text-green-500 mb-3 scale-125">
            {[...Array(5)].map((_, i) => (
              <svg key={i} xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill={i < rating ? "currentColor" : "none"} stroke={i >= rating ? "currentColor" : "none"}>
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
          </div>
          <p className="text-sm font-bold text-slate-600 bg-slate-100 px-3 py-1 rounded-full">{rating.toFixed(1)} / 5.0 Rating</p>
        </div>

      </div>
    </div>
  );
};
