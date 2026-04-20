"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, HelpCircle } from "lucide-react";

interface FAQItem {
  q: string;
  a: string;
}

const faqs: FAQItem[] = [
  {
    q: "What sectors does Arul Polymers specialize in?",
    a: "We are a multi-sector powerhouse specializing in high-precision rubber and polymer engineering for Defense, Aerospace, Automotive, Potable Water (WRAS), and Industrial heavy-duty applications."
  },
  {
    q: "Are your products certified for aerospace use?",
    a: "Absolutely. We are CEMILAC and DGAQA certified for flight-critical rubber-to-metal bonding and specialized elastomer production, meeting the most stringent defense quality standards (IATF 16949)."
  },
  {
    q: "Do you offer custom polymer formulations?",
    a: "Yes. Our in-house R&D lab specializes in custom material science, including specialized Mooney Viscosity calibrated rubber, high-abrasion ceramic hybrids, and tactical defense-grade bonding agents."
  },
  {
    q: "Where are your manufacturing units located?",
    a: "Our state-of-the-art manufacturing hubs are located in the Hosur industrial belt, India, serving a global network of clients across Indonesia, Thailand, Europe, and the Middle East."
  }
];

export function FAQAccordion() {
  const [active, setActive] = useState<number | null>(0);

  return (
    <div className="max-w-4xl mx-auto space-y-4 px-4">
      {faqs.map((faq, i) => {
        const isOpen = active === i;
        return (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className={`
              group border rounded-[2.5rem] transition-all duration-500 overflow-hidden
              ${isOpen ? 'bg-white border-[#0066FF] shadow-2xl shadow-blue-100/30' : 'bg-slate-50/50 border-slate-100 hover:border-blue-200'}
            `}
          >
            <button
              onClick={() => setActive(isOpen ? null : i)}
              className="w-full p-8 md:p-10 text-left flex items-center justify-between gap-6"
            >
              <div className="flex items-center gap-6">
                <span className={`
                  text-sm font-bt-bold w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-500
                  ${isOpen ? 'bg-[#0066FF] text-white rotate-[360deg]' : 'bg-white text-slate-400 shadow-sm group-hover:bg-blue-50 group-hover:text-blue-500'}
                `}>
                  0{i + 1}
                </span>
                <h4 className={`text-lg md:text-xl font-bt-bold tracking-tight transition-colors ${isOpen ? 'text-slate-900' : 'text-slate-600'}`}>
                  {faq.q}
                </h4>
              </div>
              
              <div className={`
                shrink-0 w-8 h-8 rounded-full border flex items-center justify-center transition-all duration-500
                ${isOpen ? 'bg-[#0066FF] border-[#0066FF] text-white rotate-180' : 'bg-white border-slate-200 text-slate-400 group-hover:border-blue-500 group-hover:text-blue-500'}
              `}>
                {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
              </div>
            </button>

            <AnimatePresence>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.5, ease: [0.04, 0.62, 0.23, 0.98] }}
                >
                  <div className="px-10 md:px-28 pb-10">
                    <div className="h-px w-full bg-slate-100 mb-8" />
                    <p className="text-slate-500 font-mont-medium text-lg leading-relaxed">
                      {faq.a}
                    </p>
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
