"use client";
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { ImageWithFallback } from "../figma/ImageWithFallback";

interface Slide {
  title: string;
  button: string;
  src: string;
}

interface StandardCarouselProps {
  slides: Slide[];
}

export function StandardCarousel({ slides }: StandardCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="relative group w-full aspect-[4/5] bg-white rounded-[3rem] shadow-2xl overflow-hidden border border-slate-100">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          transition={{ duration: 0.5 }}
          className="w-full h-full relative"
        >
          <ImageWithFallback 
            src={slides[currentIndex].src} 
            alt={slides[currentIndex].title} 
            className="w-full h-full object-contain p-12" 
          />
          <div className="absolute inset-x-0 bottom-0 p-8 bg-gradient-to-t from-white to-transparent">
             <div className="text-[10px] font-bt-bold text-[#0066FF] uppercase tracking-widest mb-1">Arul Polymers Validation</div>
             <div className="text-xl font-bt-headline text-slate-900 uppercase tracking-tighter">{slides[currentIndex].title}</div>
          </div>
        </motion.div>
      </AnimatePresence>

      <button
        onClick={prevSlide}
        className="absolute left-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/80 backdrop-blur-md border border-slate-200 flex items-center justify-center text-slate-900 shadow-xl opacity-0 group-hover:opacity-100 transition-all hover:bg-[#E31E24] hover:text-white"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/80 backdrop-blur-md border border-slate-200 flex items-center justify-center text-slate-900 shadow-xl opacity-0 group-hover:opacity-100 transition-all hover:bg-[#E31E24] hover:text-white"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
        {slides.map((_, i) => (
          <div 
            key={i} 
            className={`h-1 rounded-full transition-all ${i === currentIndex ? 'w-8 bg-[#E31E24]' : 'w-2 bg-slate-200'}`} 
          />
        ))}
      </div>
    </div>
  );
}
