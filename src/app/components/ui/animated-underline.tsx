"use client";
import React from "react";
import { cn } from "@/lib/utils";

interface AnimatedUnderlineProps {
  children: React.ReactNode;
  className?: string;
}

export const AnimatedUnderline = ({ 
  children, 
  className
}: AnimatedUnderlineProps) => {
  return (
    <div className={cn(
      "relative inline-block after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:origin-bottom-right after:scale-x-0 hover:after:origin-bottom-left hover:after:scale-x-100 after:transition-transform after:ease-in-out after:duration-300",
      "after:bg-current", // Default to text color for underline
      className
    )}>
      {children}
    </div>
  );
}
