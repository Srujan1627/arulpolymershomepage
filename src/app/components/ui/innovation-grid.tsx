"use client";

import React from "react";
import { motion } from "framer-motion";
import { Target, Zap, Activity, Crosshair } from "lucide-react";

interface InnovationItem {
  type: string;
  title: string;
  desc: string;
  icon: any;
  metric: string;
  color: string;
}

const innovations: InnovationItem[] = [
  {
    type: "VARUNASTRA WEAPON",
    title: "Grid Separator",
    desc: "Used in the homing head of the heavy-weight torpedo. High-precision insulation for critical naval assets.",
    metric: "> 550 MΩ",
    icon: Target,
    color: "#E31E24", // Arsenal Red
  },
  {
    type: "10X LONGER LIFE",
    title: "Ceramic Hose",
    desc: "India's first developed ceramic hose giving 10 times improved abrasion strength compared to regular rubber.",
    metric: "1000% LIFE",
    icon: Activity,
    color: "#0066FF", // Precision Blue
  },
  {
    type: "COLD BOND ADHESIVE",
    title: "Arul Bond CV720",
    desc: "Superior bonding solutions with quick room temperature cure. Maximum adhesion for heavy-duty industrial use.",
    metric: "12 kg/cm",
    icon: Zap,
    color: "#E31E24", // Strength Red
  },
];

export function InnovationGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 px-4">
      {innovations.map((item, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.1, duration: 0.8 }}
          whileHover={{ y: -10 }}
          className="group relative h-[480px] rounded-[3rem] bg-white border border-slate-100 p-8 pt-10 pb-10 overflow-hidden shadow-xl shadow-slate-200/50 transition-all duration-500"
        >
          {/* Corner HUD Notches */}
          <div className="absolute top-6 left-6 w-8 h-8 border-t-2 border-l-2 border-slate-100 transition-colors group-hover:border-slate-200 rounded-tl-xl" />
          <div className="absolute bottom-6 right-6 w-8 h-8 border-b-2 border-r-2 border-slate-100 transition-colors group-hover:border-slate-200 rounded-br-xl" />

          {/* Background Scanner Glow */}
          <div 
            className="absolute inset-x-0 top-0 h-1 transition-all duration-1000" 
            style={{ 
              background: `linear-gradient(90deg, transparent 0%, ${item.color}20 50%, transparent 100%)`,
              top: '0%' 
            }} 
          />

          <div className="relative z-10 flex flex-col md:flex-row gap-6 h-full p-2">
            {/* Left: Icon Area */}
            <div className="relative shrink-0 pt-2">
              <div 
                className="absolute inset-0 blur-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-700 rounded-full"
                style={{ backgroundColor: item.color }}
              />
              <div className="relative w-16 h-16 md:w-20 md:h-20 rounded-2xl flex items-center justify-center shadow-lg border border-white transition-all duration-500 group-hover:scale-105" style={{ backgroundColor: `${item.color}08` }}>
                <item.icon className="w-8 md:w-10 h-8 md:h-10" style={{ color: item.color }} strokeWidth={1.5} />
                <Crosshair className="absolute -top-2 -right-2 w-4 h-4 text-slate-300 opacity-0 group-hover:opacity-100 transition-all delay-150" />
              </div>
            </div>

            {/* Right: Content Area */}
            <div className="flex-1 flex flex-col justify-between">
               <div>
                  <h3 className="text-[9px] font-bt-bold text-slate-400 tracking-[0.2em] uppercase mb-1">{item.type}</h3>
                  <h4 className="text-lg md:text-2xl font-bt-bold text-slate-900 leading-tight mb-3">
                    {item.title}
                  </h4>
                  <p className="text-[12px] md:text-[14px] text-slate-600 leading-relaxed mb-6 font-mont-medium">
                    {item.desc}
                  </p>
               </div>

                {/* Metric HUD Base */}
                <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-5 pr-2">
                  <div>
                    <div className="text-[8px] font-bt-bold text-slate-400 uppercase mb-0.5">Performance Metric</div>
                    <div className="text-xl md:text-2xl font-bt-headline tracking-tighter text-slate-900">{item.metric}</div>
                  </div>
                  <div 
                     className="px-2 py-1 rounded-full border text-[7px] font-bt-bold uppercase tracking-widest transition-all duration-500 shrink-0"
                     style={{ borderColor: `${item.color}30`, color: item.color, backgroundColor: `${item.color}08` }}
                  >
                     Weaponized
                  </div>
                </div>
            </div>
          </div>

          {/* Scanner Line Animation */}
          <motion.div
            initial={{ top: "-100%" }}
            animate={{ top: "200%" }}
            transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
            className="absolute left-0 right-0 h-40 pointer-events-none opacity-0 group-hover:opacity-5 bg-gradient-to-b from-transparent via-slate-400 to-transparent z-0"
          />
        </motion.div>
      ))}
    </div>
  );
}
