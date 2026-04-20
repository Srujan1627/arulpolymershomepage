"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Facebook,
  Linkedin,
  Twitter,
  Quote
} from "lucide-react";
import { cn } from "./utils";
import { ImageWithFallback } from "../figma/ImageWithFallback";

interface BoardMember {
  name: string;
  role: string;
  description: string;
  imageUrl: string;
  facebookUrl?: string;
  twitterUrl?: string;
  linkedinUrl?: string;
}

const boardMembers: BoardMember[] = [
  {
    name: "Arul Vajravel",
    role: "Managing Director",
    description: "A visionary leader behind Arul Polymers, driving growth and industrial excellence through decades of innovation. His strategic foresight has positioned the Arul Group as a global benchmark in technical polymer solutions.",
    imageUrl: "/images/arul vajravel.jpeg",
    linkedinUrl: "#",
    facebookUrl: "#",
    twitterUrl: "#"
  }
];

export function BoardCarousel() {
  const currentMember = boardMembers[0];
  const isCarousel = boardMembers.length > 1;

  const socialIcons = [
    { icon: Facebook, url: currentMember.facebookUrl, label: "Facebook" },
    { icon: Twitter, url: currentMember.twitterUrl, label: "Twitter" },
    { icon: Linkedin, url: currentMember.linkedinUrl, label: "LinkedIn" },
  ];

  return (
    <div className="w-full max-w-[1400px] mx-auto px-4 font-bt-regular mb-40">
      {/* Desktop layout - Increased Row Length & Slim Profile */}
      <div className='hidden md:flex relative items-center justify-center min-h-[500px] pt-10'>
        {/* Avatar - Slim Profile & OVERLAPPING Card */}
        <motion.div 
          className='w-[450px] h-[450px] rounded-[3.5rem] overflow-hidden bg-slate-100 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.6)] flex-shrink-0 z-20 relative -top-8'
          layoutId="avatar"
        >
          <AnimatePresence mode='wait'>
            <motion.div
              key={currentMember.imageUrl}
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className='w-full h-full'
            >
              <ImageWithFallback
                src={currentMember.imageUrl}
                alt={currentMember.name}
                className='w-full h-full object-cover'
              />
            </motion.div>
          </AnimatePresence>
        </motion.div>

        {/* Card - Maximum Row Length (max-w-6xl) with Extra Left Padding for Overlap Visibility */}
        <motion.div 
          className='relative rounded-[3.5rem] shadow-[0_80px_120px_-40px_rgba(0,0,0,0.6)] p-12 md:p-14 md:pl-48 ml-[-120px] z-10 max-w-6xl flex-1 border border-white/5 overflow-hidden'
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {/* Dotted Mesh Background Overlay */}
          <div className="absolute inset-0 bg-[#0f172a]" />
          <div className="absolute inset-0 opacity-40 bg-gradient-to-br from-[#450a0a] via-[#0f172a] to-[#014d7c]" />
          <div 
              className="absolute inset-0 opacity-20 pointer-events-none" 
              style={{ 
                  backgroundImage: 'radial-gradient(circle at 1.5px 1.5px, #ffffff 1px, transparent 0)', 
                  backgroundSize: '24px 24px' 
              }} 
          />

          <div className="absolute top-10 right-12 opacity-[0.03]">
             <Quote size={90} className="text-white" />
          </div>

          <AnimatePresence mode='wait'>
            <motion.div
              key={currentMember.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="relative z-10"
            >
              <div className='mb-6'>
                <div className="flex items-center gap-4 mb-4">
                   <div className="h-px w-12 bg-[#E31E24]" />
                   <span className="text-[#E31E24] text-[10px] font-bt-bold uppercase tracking-[0.6em]">{currentMember.role}</span>
                </div>
                <h2 className='text-3xl lg:text-5xl font-bt-headline text-white leading-none uppercase tracking-tighter'>
                  {currentMember.name}
                </h2>
              </div>

              <p className='text-white/70 text-lg md:text-2xl leading-relaxed mb-10 font-mont-regular italic font-light tracking-wide w-full'>
                "{currentMember.description}"
              </p>

              <div className='flex space-x-6'>
                {socialIcons.map(({ icon: IconComponent, url, label }) => (
                  <a
                    key={label}
                    href={url || "#"}
                    target='_blank'
                    rel='noopener noreferrer'
                    className='w-10 h-10 bg-white/5 border border-white/10 rounded-full flex items-center justify-center transition-all hover:bg-[#E31E24] hover:text-white hover:scale-110 shadow-sm text-white/40 group'
                    aria-label={label}
                  >
                    <IconComponent className='w-4 h-4 transition-colors' />
                  </a>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Mobile layout */}
      <div className='md:hidden max-w-sm mx-auto text-center'>
        {/* Avatar */}
        <div className='w-full aspect-square bg-slate-100 rounded-[2.5rem] overflow-hidden mb-8 shadow-xl'>
          <AnimatePresence mode='wait'>
            <motion.div
              key={currentMember.imageUrl}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className='w-full h-full'
            >
              <ImageWithFallback
                src={currentMember.imageUrl}
                alt={currentMember.name}
                className='w-full h-full object-cover'
              />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Card content - Modernized with Dotted Gradient Background */}
        <div className='relative p-10 rounded-[3rem] overflow-hidden bg-[#0f172a] shadow-2xl border border-white/5'>
           {/* Dotted Mesh Background Overlay */}
          <div className="absolute inset-0 opacity-40 bg-gradient-to-br from-[#450a0a] via-[#0f172a] to-[#0066FF]" />
          <div 
              className="absolute inset-0 opacity-10 pointer-events-none" 
              style={{ 
                  backgroundImage: 'radial-gradient(circle at 1.5px 1.5px, #ffffff 1px, transparent 0)', 
                  backgroundSize: '16px 16px' 
              }} 
          />

          <AnimatePresence mode='wait'>
            <motion.div
              key={currentMember.name}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4 }}
              className="relative z-10"
            >
              <div className="flex items-center justify-center gap-3 mb-4">
                 <div className="h-px w-6 bg-[#E31E24]" />
                 <span className="text-[#E31E24] text-[9px] font-bt-bold uppercase tracking-widest">{currentMember.role}</span>
              </div>
              <h2 className='text-3xl font-bt-headline text-white uppercase tracking-tighter mb-4'>
                {currentMember.name}
              </h2>
              
              <p className='text-white/60 text-sm leading-relaxed mb-10 font-mont-regular italic font-light'>
                "{currentMember.description}"
              </p>
              
              <div className='flex justify-center space-x-4'>
                {socialIcons.map(({ icon: IconComponent, url, label }) => (
                  <a
                    key={label}
                    href={url || "#"}
                    className='w-11 h-11 bg-white/5 border border-white/10 rounded-full flex items-center justify-center text-white/40'
                    aria-label={label}
                  >
                    <IconComponent className='w-4 h-4' />
                  </a>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Bottom navigation - Only show if multiple members */}
      {isCarousel && (
        <div className='flex justify-center items-center gap-6 mt-4'>
          {/* Previous */}
          <button
            onClick={() => {}} // Placeholder or handle previous
            className='w-12 h-12 rounded-full bg-white border border-slate-200 shadow-lg flex items-center justify-center hover:bg-slate-50 transition-all hover:scale-110'
          >
            <ChevronLeft className='w-5 h-5 text-slate-600' />
          </button>

          {/* Dots */}
          <div className='flex gap-2.5'>
            {boardMembers.map((_, dotIndex) => (
              <button
                key={dotIndex}
                className={cn(
                  "w-2 h-2 rounded-full transition-all duration-300 bg-[#0066FF] w-6"
                )}
              />
            ))}
          </div>

          {/* Next */}
          <button
            onClick={() => {}} // Placeholder or handle next
            className='w-12 h-12 rounded-full bg-white border border-slate-200 shadow-lg flex items-center justify-center hover:bg-slate-50 transition-all hover:scale-110'
          >
            <ChevronRight className='w-5 h-5 text-slate-600' />
          </button>
        </div>
      )}
    </div>
  );
}
