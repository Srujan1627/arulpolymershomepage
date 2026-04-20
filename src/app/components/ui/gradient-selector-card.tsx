"use client";

import { useState, useRef, useEffect } from "react";
import { motion, useReducedMotion, AnimatePresence } from "framer-motion";
import { cn } from "../../../lib/utils";

export interface GradientOption {
  id: string;
  label: string;
  title: string;
  desc: string;
  icon: any;
  color: string;
  gradientFrom: string;
  gradientTo: string;
}

interface GradientSelectorProps {
  options: GradientOption[];
  defaultSelected?: string;
  onSelectionChange?: (option: GradientOption, index: number) => void;
  className?: string;
}

export function GradientSelector({
  options,
  defaultSelected,
  onSelectionChange,
  className
}: GradientSelectorProps) {
  const [selectedIndex, setSelectedIndex] = useState<number>(
    defaultSelected ? options.findIndex(opt => opt.id === defaultSelected) : 0
  );
  
  const [gradientPosition, setGradientPosition] = useState<{ x: number; y: number } | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const circleRefs = useRef<(HTMLDivElement | null)[]>([]);
  const shouldReduceMotion = useReducedMotion();

  const activeOption = options[selectedIndex];

  useEffect(() => {
    if (selectedIndex >= 0 && circleRefs.current[selectedIndex] && containerRef.current) {
      const circleElement = circleRefs.current[selectedIndex];
      const containerElement = containerRef.current;
      
      const circleRect = circleElement.getBoundingClientRect();
      const containerRect = containerElement.getBoundingClientRect();
      
      const relativeX = circleRect.left + (circleRect.width / 2) - containerRect.left;
      const relativeY = circleRect.top + (circleRect.height / 2) - containerRect.top;
      
      setGradientPosition({ x: relativeX, y: relativeY });
    }
  }, [selectedIndex]);

  const handleCircleClick = (option: GradientOption, index: number) => {
    setSelectedIndex(index);
    onSelectionChange?.(option, index);
  };

  const createOrbitalDots = (count: number, radius: number, color: string) => {
    const dots = [];
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * 2 * Math.PI;
      const x = Math.cos(angle) * radius;
      const y = Math.sin(angle) * radius;
      
      dots.push(
        <motion.div
          key={i}
          className="absolute w-1 h-1 rounded-full"
          initial={{ opacity: 0, scale: 0.3 }}
          animate={{ opacity: 1, scale: 1, x: x - 2, y: y - 2 }}
          transition={{
            duration: 0.6,
            delay: i * 0.03,
            type: "spring",
            stiffness: 400
          }}
          style={{
            backgroundColor: color,
            left: '50%',
            top: '50%',
          }}
        />
      );
    }
    return dots;
  };

  return (
    <div 
      ref={containerRef}
      className={cn(
        "relative flex flex-col items-center gap-0 p-4 md:p-6 rounded-[3rem] overflow-hidden transition-all duration-1000 border border-white/20 shadow-2xl mx-auto max-w-5xl",
        className
      )}
      style={{
        background: `linear-gradient(135deg, ${activeOption.gradientFrom}08, ${activeOption.gradientTo}15)`,
      }}
    >
      {/* Decorative Blur Orbs */}
      <div 
        className="absolute top-0 right-0 w-48 h-48 blur-[80px] rounded-full transition-colors duration-1000"
        style={{ backgroundColor: `${activeOption.color}15` }}
      />
      <div 
        className="absolute bottom-0 left-0 w-48 h-48 blur-[80px] rounded-full transition-colors duration-1000"
        style={{ backgroundColor: `${activeOption.color}10` }}
      />
      
      {/* The Interactive Rail - Concentrated */}
      <div className="relative z-10 w-full max-w-3xl flex items-center justify-center mb-6">
        <div className="flex items-center justify-center gap-3 md:gap-6 bg-white/40 backdrop-blur-2xl rounded-2xl md:rounded-full px-5 py-3 md:px-8 md:py-4 shadow-lg border border-white/50">
          {options.map((option, index) => (
            <div key={option.id} className="flex items-center gap-3 md:gap-6">
              <div 
                ref={(el) => { circleRefs.current[index] = el; }}
                className={cn(
                  "relative cursor-pointer transition-all duration-500",
                  selectedIndex === index ? "w-6 h-6" : "w-4 h-4 hover:scale-125",
                  "rounded-full border-2 border-transparent"
                )}
                onClick={() => handleCircleClick(option, index)}
                style={{
                  backgroundColor: selectedIndex >= index ? option.color : '#cbd5e1',
                  boxShadow: selectedIndex === index 
                    ? `0 0 25px ${option.color}70, inset 0 0 8px rgba(255,255,255,0.5)`
                    : 'none',
                  transform: selectedIndex === index ? 'scale(1.1)' : 'scale(1)'
                }}
              >
                {selectedIndex === index && createOrbitalDots(8, 14, option.color)}
              </div>
              
              {index < options.length - 1 && (
                <div 
                  className="w-4 md:w-10 h-1 rounded-full transition-all duration-700 opacity-60"
                  style={{
                    background: selectedIndex > index 
                      ? `linear-gradient(to right, ${options[index].color}, ${options[index+1].color})`
                      : '#cbd5e1'
                  }}
                />
              )}
            </div>
          ))}
        </div>
      </div>
      
      {/* Content Display - More Concentrated */}
      <div 
        className="relative z-10 w-full max-w-2xl bg-gradient-to-br from-[#FF1A24]/10 via-[#2D4589]/10 to-[#0066FF]/10 backdrop-blur-3xl p-8 md:p-10 rounded-[2.5rem] border border-white/40 min-h-[300px] flex flex-col items-center text-center shadow-inner transition-all duration-700 hover:border-white/60"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={activeOption.id}
            initial={{ opacity: 0, y: 15, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -15, scale: 0.98 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="flex flex-col items-center"
          >
            <div 
              className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 shadow-md"
              style={{ background: `linear-gradient(135deg, ${activeOption.gradientFrom}, ${activeOption.gradientTo})`, color: 'white' }}
            >
              <activeOption.icon size={32} />
            </div>
            <h4 className="text-sm font-bt-bold uppercase tracking-[0.3em] mb-4" style={{ color: activeOption.color }}>
              {activeOption.label}
            </h4>
            <h3 className="text-3xl font-bt-headline text-slate-900 mb-6 px-4">
              {activeOption.title}
            </h3>
            <p className="text-lg text-slate-500 font-mont-regular leading-relaxed">
              {activeOption.desc}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
