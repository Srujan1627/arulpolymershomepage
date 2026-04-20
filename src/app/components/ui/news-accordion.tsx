"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Calendar, ArrowUpRight } from "lucide-react";

interface NewsItem {
  title: string;
  desc: string;
  tag: string;
  image?: string;
}

const newsItems: NewsItem[] = [
  {
    tag: "Launch",
    title: "Plastic Injection Moulding Launched",
    desc: "We are pleased to announce the launch of our Plastic Injection Moulding services, marking an important step in expanding our manufacturing capabilities. This advanced process enables the production of high-quality, precision-engineered plastic components with excellent consistency, durability, and efficiency. With this launch, we aim to better serve diverse industry requirements by delivering cost-effective and reliable moulded products tailored to customer specifications.",
    image: "/images/latestnews1.png"
  },
  {
    tag: "Exhibition",
    title: "Participated in IME+ISME 2025 Expo, Kolkata",
    desc: "We are pleased to announce our participation in IME + ISME 2025, one of the premier exhibitions and conferences for the mining, equipment, minerals, and engineering industries. The event provided an excellent platform to showcase our latest solutions, connect with industry leaders, and explore emerging trends and innovations in the mining sector. We were delighted to engage with partners, clients, and professionals from across the industry and look forward to building stronger collaborations in the future.",
    image: "/images/latestnews3.png"
  },
  {
    tag: "Development",
    title: "Pinch Valve Sleeve Development",
    desc: "Short Announcement: We are excited to announce the development of our next-generation pinch valve sleeves, engineered for enhanced durability, precision flow control, and reliable performance in demanding industrial applications. Designed with high-quality elastomer materials and optimized for longer service life, this innovation reflects our commitment to efficiency, safety, and operational excellence.",
    image: "/images/latestnews2.png"
  },
];

export function NewsAccordion() {
  const [expanded, setExpanded] = useState<number | null>(0);

  return (
    <div className="space-y-4">
      {newsItems.map((news, i) => {
        const isExpanded = i === expanded;
        return (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className={`
              group border rounded-[2rem] transition-all duration-500 overflow-hidden
              ${isExpanded ? 'bg-white border-[#0066FF] shadow-2xl shadow-blue-100/50' : 'bg-slate-50 border-slate-100 hover:border-slate-200'}
            `}
          >
            <button
              onClick={() => setExpanded(isExpanded ? null : i)}
              className="w-full p-6 md:p-8 text-left flex items-start justify-between gap-4"
            >
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <span className={`text-[9px] font-bt-bold uppercase tracking-widest px-2 py-1 rounded-md ${isExpanded ? 'bg-[#0066FF] text-white' : 'bg-slate-200 text-slate-500 opacity-60'}`}>
                    {news.tag}
                  </span>
                </div>
                <h4 className={`text-xl font-bt-bold leading-tight transition-colors ${isExpanded ? 'text-slate-900' : 'text-slate-600'}`}>
                  {news.title}
                </h4>
              </div>
              <div className={`mt-2 p-2 rounded-full transition-all duration-500 ${isExpanded ? 'bg-[#0066FF] text-white rotate-180' : 'bg-white text-slate-400'}`}>
                <ChevronDown className="w-5 h-5" />
              </div>
            </button>

            <AnimatePresence>
              {isExpanded && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.4, ease: "circOut" }}
                >
                  <div className="px-8 pb-8 pt-0">
                    <div className="h-px w-full bg-slate-100 mb-6" />
                    <div className="flex flex-col md:flex-row gap-8 items-center">
                      {news.image && (
                        <div className="w-full md:w-1/3 shrink-0 rounded-3xl overflow-hidden shadow-sm border border-slate-100 bg-slate-50 aspect-video relative p-4">
                          <img 
                            src={news.image} 
                            alt={news.title}
                            className="absolute inset-0 w-full h-full object-contain p-6 transition-transform duration-500 group-hover:scale-105"
                            onError={(e) => {
                              // If image fails to load, hide it
                              (e.target as HTMLImageElement).style.display = 'none';
                            }}
                          />
                        </div>
                      )}
                      <div className="flex-1">
                        <p className="text-slate-500 font-mont-medium leading-relaxed text-sm md:text-base text-justify">
                          {news.desc}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        );
      })}
    </div>
  );
}
