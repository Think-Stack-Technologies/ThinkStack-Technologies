"use client";

import { HTMLMotionProps, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import React from "react";

interface ButtonProps extends HTMLMotionProps<"button"> {
  variant?: "primary" | "secondary" | "outline";
  children: React.ReactNode;
  icon?: boolean;
}

export const Button = ({
  variant = "primary",
  children,
  icon = false,
  className = "",
  ...props
}: ButtonProps) => {
  const baseStyles =
    "inline-flex items-center justify-center px-6 py-3 rounded-2xl font-medium transition-all duration-300 shadow-sm";

  const variants = {
    primary:
      "bg-[#2563EB] text-white hover:bg-blue-700 hover:shadow-[0_0_20px_rgba(37,99,235,0.4)]",
    secondary:
      "bg-white text-[#2563EB] border border-gray-200 hover:border-[#2563EB] hover:shadow-md",
    outline:
      "bg-transparent text-white border border-white hover:bg-white hover:text-[#0B1B3B]",
  };

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
      {icon && <ArrowRight className="ml-2 w-4 h-4" />}
    </motion.button>
  );
};
