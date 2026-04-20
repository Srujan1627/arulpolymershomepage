"use client";

import React from "react";
import { motion } from "framer-motion";

const clients = [
  "P.T. INDO BHARATH RAYON, JAKARTA, INDONESIA",
  "P.T. SOUTH PACIFIC VISCOSE, JAKARTA, INDONESIA",
  "THAI RAYON PUBLIC CO. LTD, BANGKOK, THAILAND",
  "KARNAPHULI FERTILIZER COMPANY LTD, BANGLADESH",
  "SAMUDA CHEMICALS, BANGLADESH",
  "TASNIM CHEMICALS, BANGLADESH",
  "INDORAMA – ICS SENEGAL",
  "DEGREMONT (SUEZ INTERNATIONAL), FRANCE",
  "AL ANSARI ENGG SERVICES LLC, OMAN",
  "NAKILAT-KEPPEL OFFSHORE & MARINE LTD, QATAR",
  "FABCON INDUSTRIES SERVICES LLC, UAE",
  "JORDAN BROMINE CO. LTD. (JBC)",
  "AL QAWAFEL IND. AGR. CO., JORDAN",
  "ASAD ADVANCED TECHNOLOGIES, SAUDI ARABIA",
  "ENERMOVE SRL, ITALY",
  "FOUZ CHEMICAL COMPANY, SAUDI ARABIA",
  "BHARAIN RUBBER"
];

export function ClientTicker() {
  return (
    <div className="w-full bg-white/40 backdrop-blur-md border-t border-blue-500/10 py-4 overflow-hidden relative group">
      <div className="flex whitespace-nowrap">
        <motion.div
           animate={{ x: [0, -1000] }}
           transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
           className="flex gap-16 items-center px-4"
        >
          {clients.concat(clients).map((client, i) => (
            <div key={i} className="flex items-center gap-4">
              <span className="text-[10px] font-bt-bold text-[#0066FF] uppercase tracking-widest opacity-60">
                • {client}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
