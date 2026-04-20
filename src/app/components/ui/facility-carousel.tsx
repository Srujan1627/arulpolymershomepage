import { motion } from "motion/react";
import {
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
  Factory,
  Layers,
  Cpu,
  Zap,
  Pickaxe,
} from "lucide-react";
import { cn } from "../../../lib/utils";
import { ImageWithFallback } from "../figma/ImageWithFallback";

interface Facility {
  name: string;
  title: string;
  description: string;
  imageUrl: string;
  tags: string[];
  icon: React.ReactNode;
  color: string;
}

const facilities: Facility[] = [
  {
    name: "01",
    title: "Advanced Mixing Facility",
    description: "Our high-capacity mixing division ensures precise polymer compounding for all industrial applications, maintaining the highest standards of consistency and material integrity.",
    imageUrl: "/images/mixing.jpg",
    tags: ["Advanced Mixing", "Consistency"],
    icon: <Factory className="w-6 h-6" />,
    color: "#FF1A24"
  },
  {
    name: "02",
    title: "Calendering Facility",
    description: "Precision sheet pre-forming lines delivering accurate rubber profiling for tank lining, pipe protection, and specialized industrial sheeting.",
    imageUrl: "/images/calendering.png",
    tags: ["Sheet Profiling", "Precision"],
    icon: <Layers className="w-6 h-6" />,
    color: "#0066FF"
  },
  {
    name: "03",
    title: "Rubber Moulding Facility",
    description: "Advanced moulding facility capable of producing complex seals, gaskets, and large-diameter industrial components with absolute precision.",
    imageUrl: "/images/moulding.jpg",
    tags: ["Custom Moulding", "High Capacity"],
    icon: <Cpu className="w-6 h-6" />,
    color: "#FF1A24"
  },
  {
    name: "04",
    title: "Plastic Injection Facility",
    description: "Dedicated plastic injection moulding hub for high-precision OEM components, serving automotive and defense sectors with rigorous quality control.",
    imageUrl: "/images/Plastic Injection.png",
    tags: ["OEM Components", "High Precision"],
    icon: <Zap className="w-6 h-6" />,
    color: "#0066FF"
  },
  {
    name: "05",
    title: "Mining & Mineral Facility",
    description: "Specialized infrastructure for the manufacturing of Ball Mill Liners, impact bars, and heavy-duty wear protection solutions for global mining operations.",
    imageUrl: "/images/mining.jpg",
    tags: ["Mill Liners", "Wear Protection"],
    icon: <Pickaxe className="w-6 h-6" />,
    color: "#FF1A24"
  },
];

export function FacilityShowcase({ className }: { className?: string }) {
  return (
    <div className={cn("w-full max-w-[1600px] mx-auto px-4 flex flex-col gap-12", className)}>
      {facilities.map((current, index) => (
        <motion.div 
          key={current.title}
          initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: index * 0.1 }}
          className="flex flex-col md:flex-row bg-white overflow-hidden shadow-2xl rounded-[2.5rem] border border-slate-100 group hover:shadow-3xl hover:border-[#0066FF]/30 transition-all duration-500 h-auto md:h-[380px]"
        >
          {/* Left Side: Level/Icon (Strip Accent) */}
          <div className="w-full md:w-36 bg-slate-50 flex md:flex-col items-center justify-center gap-6 p-6 border-b md:border-b-0 md:border-r border-slate-100 group-hover:bg-[#0066FF] group-hover:text-white transition-colors duration-500">
            <div className="flex flex-col items-center">
                <span className="text-[12px] font-bt-bold text-slate-400 group-hover:text-white/60 uppercase tracking-tighter mb-2 font-mono">Level</span>
                <span className="text-4xl font-bt-headline text-slate-900 group-hover:text-white leading-none">{current.name}</span>
            </div>
            <div className="h-px w-14 bg-slate-200 group-hover:bg-white/20 hidden md:block" />
            <div className="p-4 rounded-3xl bg-white text-[#0066FF] shadow-sm group-hover:bg-white/10 group-hover:text-white transition-all transform group-hover:rotate-12 group-hover:scale-110">
                {current.icon}
            </div>
          </div>

          {/* Middle: Content (The Optimal "Strip") */}
          <div className="flex-1 p-8 md:p-14 flex flex-col justify-center">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
                <h3 className="text-2xl md:text-5xl font-bt-headline text-slate-900 uppercase tracking-tighter group-hover:text-[#0066FF] transition-colors leading-[0.95]">
                {current.title}
                </h3>
                
                <div className="flex flex-wrap gap-2.5">
                    {/* Tags removed as requested for consistency */}
                </div>
            </div>
            
            <p className="text-slate-500 font-mont-regular text-base leading-relaxed line-clamp-4 md:line-clamp-5 max-w-5xl">
              {current.description}
            </p>
          </div>

          {/* Right Side: Image (Strip Anchor) */}
          <div className="w-full md:w-[500px] h-80 md:h-full relative overflow-hidden bg-white border-l border-slate-100">
            <ImageWithFallback
              src={current.imageUrl}
              alt={current.title}
              className="w-full h-full object-contain p-12 transition-transform duration-[2000ms] group-hover:scale-105 contrast-125"
            />
            <div className="absolute inset-0 bg-gradient-to-l from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </div>
        </motion.div>
      ))}
    </div>
  );
}
