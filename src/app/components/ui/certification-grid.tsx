"use client";

/**
 * CertificationGrid - An interactive scroll-based achievement stack.
 */

import { motion } from "framer-motion";
import { ShieldCheck, Award, CheckCircle, Droplets, Landmark, Trophy, Plane, FileCheck, Zap } from "lucide-react";
import ScrollStack, { ScrollStackItem } from "./scroll-stack";
import { Carousel } from "./Carousel"; // Keep 3D one for other uses if any
import { StandardCarousel } from "./StandardCarousel";

interface Cert {
  name: string;
  cat: string;
  icon: any;
  color: string;
  gradient: string;
  img?: string | string[];
}

const certifications: Cert[] = [
  { 
    name: "ISO 9001:2015", 
    cat: "GLOBAL QUALITY MANAGEMENT", 
    icon: ShieldCheck, 
    color: "#FF1A24", 
    gradient: "from-red-50 to-red-100/50",
    img: "/images/c8.png"
  },
  { 
    name: "IATF 16949:2016", 
    cat: "AUTOMOTIVE QUALITY MANAGEMENT", 
    icon: ShieldCheck, 
    color: "#0066FF", 
    gradient: "from-blue-50 to-blue-100/50",
    img: "/images/c9.png"
  },
  { 
    name: "U2-ISO 9001:2015", 
    cat: "GLOBAL QUALITY MANAGEMENT", 
    icon: ShieldCheck, 
    color: "#FF1A24", 
    gradient: "from-red-50 to-red-100/50",
    img: "/images/c1.png"
  },
  { 
    name: "U2-IATF 16949:2016", 
    cat: "AUTOMOTIVE QUALITY MANAGEMENT", 
    icon: ShieldCheck, 
    color: "#0066FF", 
    gradient: "from-blue-50 to-blue-100/50",
    img: "/images/c11.png"
  },
  { 
    name: "BIS LICENSE", 
    cat: "IS 5382:2018 RUBBER SEALS", 
    icon: FileCheck, 
    color: "#0066FF", 
    gradient: "from-blue-50 to-blue-100/50",
    img: ["/images/c6.png", "/images/c7.png"]
  },
  { 
    name: "ISO 4633:2023", 
    cat: "RUBBER SEALS FOR WATER PIPELINES", 
    icon: Droplets, 
    color: "#0066FF", 
    gradient: "from-blue-50 to-blue-100/50",
    img: "/images/c4.png"
  },
  { 
    name: "BS EN 681-1:1996", 
    cat: "VULCANIZED RUBBER FOR JOINT SEALS", 
    icon: Plane, 
    color: "#FF1A24", 
    gradient: "from-red-50 to-red-100/50",
    img: "/images/c3.png"
  }
];

export function CertificationGrid() {
  return (
    <section className="mb-20 py-8 relative overflow-hidden px-4">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-12 relative">
          <motion.div 
             initial={{ opacity: 0, scale: 0.5 }}
             whileInView={{ opacity: 1, scale: 1 }}
             className="inline-flex items-center gap-2 px-4 py-2 bg-slate-100 rounded-full border border-slate-200 text-slate-500 text-[10px] font-bt-bold uppercase tracking-[0.2em] mb-2"
          >
            <Award className="w-3 h-3" /> Industry Standards
          </motion.div>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-bt-headline uppercase tracking-tighter text-slate-900 leading-none">
            Certifications <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF1A24] to-[#0066FF]">& Recognition</span>
          </h2>
        </div>

        <div className="mt-12 space-y-6">
          {certifications.map((cert, i) => {
            return (
              <motion.div 
                key={cert.name}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center gap-4 md:gap-8 bg-white p-4 md:p-6 rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/50 group hover:border-[#0066FF]/20 transition-all overflow-hidden"
              >
                {/* Icon Area */}
                <div 
                  className="w-14 md:w-20 h-14 md:h-20 rounded-2xl flex items-center justify-center shrink-0 shadow-inner border border-slate-50 group-hover:bg-white transition-all"
                  style={{ backgroundColor: `${cert.color}10`, color: cert.color }}
                >
                  <cert.icon className="w-8 md:w-10 h-8 md:h-10" />
                </div>
                
                {/* Name & Cat */}
                <div className="flex-1">
                  <h4 className="text-sm md:text-2xl font-bt-bold text-slate-900 leading-tight mb-1">
                    {cert.name}
                  </h4>
                  <p className="text-[9px] md:text-[11px] font-bt-bold text-slate-400 uppercase tracking-[0.2em]">
                    {cert.cat}
                  </p>
                </div>

                {/* Actual Certificate Photo in the same row */}
                {cert.img && (
                    <div className="w-16 md:w-32 aspect-[3/4] rounded-xl overflow-hidden shadow-md border border-slate-100 shrink-0 group-hover:scale-105 transition-transform flex">
                       {Array.isArray(cert.img) ? (
                           cert.img.map((src, imgIdx) => (
                               <img 
                                key={imgIdx}
                                src={src} 
                                alt={`${cert.name} ${imgIdx + 1}`} 
                                className="w-full h-full object-cover flex-1"
                                loading="lazy"
                               />
                           ))
                       ) : (
                           <img 
                            src={cert.img} 
                            alt={cert.name} 
                            className="w-full h-full object-cover"
                            loading="lazy"
                           />
                       )}
                    </div>
                )}

                <div className="hidden md:flex flex-col items-center gap-1 opacity-20 group-hover:opacity-100 transition-opacity">
                   <div className="w-1 h-4 rounded-full bg-[#E31E24]" />
                   <div className="w-1 h-4 rounded-full bg-[#0066FF]" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
