"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "./utils";
import { ArrowUpRight } from "lucide-react";

interface ExpandCardItem {
  title: string;
  description?: string;
  link?: string;
}

interface ExpandCardsProps {
  items: ExpandCardItem[];
  className?: string;
}

const ExpandCards = ({ items, className }: ExpandCardsProps) => {
  const [expandedIndex, setExpandedIndex] = useState(2); // Start with a middle one expanded

  // Premium color palettes matching the brand (Red & Blue variations)
  const gradients = [
    "from-[#E31E24] to-[#991B1B]", // Deep Red
    "from-[#0066FF] to-[#004a7c]", // Deep Blue
    "from-[#FF1A24] to-[#0066FF]", // Red to Blue
    "from-[#0066FF] to-[#FF1A24]", // Blue to Red
    "from-[#1e293b] to-[#0066FF]", // Slate to Blue
    "from-[#450a0a] to-[#E31E24]", // Dark Maroon to Red
  ];

  return (
    <div className={cn("w-full py-12 overflow-hidden", className)}>
      <div className="flex w-full flex-col md:flex-row items-stretch justify-center gap-3 h-[600px] md:h-[450px] px-4 font-bt-regular">
        {items.map((item, idx) => (
          <motion.div
            key={idx}
            className={cn(
              "relative cursor-pointer overflow-hidden rounded-[3rem] border border-white/20 shadow-2xl transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] bg-gradient-to-br",
              gradients[idx % gradients.length],
              expandedIndex === idx ? "flex-[6]" : "flex-[1]"
            )}
            onMouseEnter={() => setExpandedIndex(idx)}
            onClick={() => {
                if(expandedIndex === idx && item.link) {
                    window.location.href = item.link;
                } else {
                    setExpandedIndex(idx);
                }
            }}
          >
            {/* Subtle Texture Overlay */}
            <div className="absolute inset-0 opacity-[0.05] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '24px 24px' }} />
            
            {/* Glossy Overlay */}
            <div 
              className={cn(
                "absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent transition-opacity duration-500",
                expandedIndex === idx ? "opacity-100" : "opacity-30"
              )}
            />

            {/* Content Wrap */}
            <div className="absolute inset-0 p-6 md:p-12 flex flex-col justify-end overflow-hidden">
              <AnimatePresence mode="wait">
                {expandedIndex === idx ? (
                  <motion.div
                    key="expanded"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 10 }}
                    transition={{ duration: 0.4, delay: 0.2 }}
                    className="space-y-6"
                  >
                    <div className="flex items-center gap-3">
                       <div className="w-2 h-2 rounded-full bg-white animate-pulse shadow-[0_0_15px_white]" />
                       <span className="text-white/70 text-[10px] font-bt-bold uppercase tracking-[0.4em]">Integrated Solution Sector</span>
                    </div>
                    <h3 className="text-white text-4xl md:text-7xl font-bt-headline uppercase tracking-tighter leading-[0.85] max-w-2xl drop-shadow-2xl">
                      {item.title}
                    </h3>
                    {item.description && (
                      <p className="text-white/80 text-base md:text-lg font-mont-regular leading-relaxed max-w-xl line-clamp-3 md:line-clamp-none italic font-light">
                        "{item.description}"
                      </p>
                    )}
                    
                    {item.link && (
                        <div className="pt-4">
                            <motion.button 
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="px-6 py-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-[10px] font-bt-bold uppercase tracking-[0.3em] flex items-center gap-3 hover:bg-white hover:text-black transition-all group"
                            >
                                Explorer Industry <ArrowUpRight className="w-4 h-4 group-hover:rotate-45 transition-transform" />
                            </motion.button>
                        </div>
                    )}
                  </motion.div>
                ) : (
                  <motion.div
                    key="collapsed"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="h-full flex items-center justify-center translate-y-[-10px]"
                  >
                    <div className="[writing-mode:vertical-lr] rotate-180 flex items-center gap-3">
                       <span className="text-white font-bt-bold text-xs md:text-sm uppercase tracking-[0.5em] whitespace-nowrap opacity-80 group-hover:opacity-100 transition-opacity">
                         {item.title}
                       </span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default ExpandCards;
