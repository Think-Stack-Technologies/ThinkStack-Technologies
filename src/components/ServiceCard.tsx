"use client";

import { motion } from "framer-motion";
import { Monitor, Smartphone, Code, BrainCircuit } from "lucide-react";

interface ServiceCardProps {
  title: string;
  description: string;
  icon: string;
}

const icons: Record<string, React.ReactNode> = {
  Monitor: <Monitor className="w-8 h-8 text-[#2563EB]" />,
  Smartphone: <Smartphone className="w-8 h-8 text-[#2563EB]" />,
  Code: <Code className="w-8 h-8 text-[#2563EB]" />,
  BrainCircuit: <BrainCircuit className="w-8 h-8 text-[#2563EB]" />,
};

import Image from "next/image";

const customIcons: Record<string, string> = {
  "Web Development": "/images/web-dev-icon.png",
  "App Development": "/images/app-dev-icon.png",
  "AI Solutions": "/images/ai-icon.png",
  "SaaS Platforms": "/images/saas-icon.png",
  "UI/UX Design": "/images/ui-ux-icon.png",
  "Backend Systems": "/images/backend-icon.png",
};

export const ServiceCard = ({ title, description, icon }: ServiceCardProps) => {
  const customIconSrc = customIcons[title];
  const hasCustomLogo = !!customIconSrc;

  return (
    <motion.div
      whileHover={{ y: -5 }}
      className={`bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border ${
        hasCustomLogo ? "border-blue-200 shadow-blue-100/50" : "border-gray-100"
      }`}
    >
      <motion.div 
        animate={hasCustomLogo ? { y: [0, -8, 0] } : {}}
        transition={hasCustomLogo ? { repeat: Infinity, duration: 2.5, ease: "easeInOut" } : {}}
        className="w-16 h-16 rounded-xl bg-blue-50 flex items-center justify-center mb-6"
      >
        {customIconSrc ? (
          <Image src={customIconSrc} alt={`${title} Logo`} width={40} height={40} className="object-contain" />
        ) : (
          icons[icon]
        )}
      </motion.div>
      <h3 className="text-xl font-bold text-[#0B1B3B] mb-4">{title}</h3>
      <p className="text-gray-600 leading-relaxed">{description}</p>
    </motion.div>
  );
};
