import { motion } from "motion/react";
import { useParams, Link } from "react-router";
import { ArrowLeft, ArrowUpRight, ShieldCheck, Zap, Factory } from "lucide-react";
import { ImageWithFallback } from "../figma/ImageWithFallback";

const industryData: Record<string, any> = {
  aerospace: {
    title: "Aerospace & Defence",
    tagline: "High Quality Rubber Parts for Planes and Defense",
    description: "We make very strong and reliable rubber parts for aircraft and military equipment. We are a certified company known for making high-quality parts that work in extreme conditions.",
    image: "/images/image.png",
    specs: [
      { label: "Electricity Proof", value: "High Resistance" },
      { label: "Military Standard", value: "Certified Quality" },
      { label: "Cold/Heat Proof", value: "Extreme Durability" }
    ]
  },
  automobile: {
     title: "Automobile & OEM",
     tagline: "The Future of Industrial Mobility",
     description: "We manufacture high-performance engine mounts, specialized seals, and custom molded rubber components for global automotive OEMs. Our parts are designed for maximum dampening and extreme longevity.",
     image: "/images/image 2.png",
     specs: [
       { label: "Standards", value: "IATF 16949:2016" },
       { label: "Vibration", value: "Zero Shift Matrix" },
       { label: "Lifecycle", value: "Extended Longevity" }
     ]
  },
  mining: {
    title: "Mining",
    tagline: "Unyielding Protection for Infinite Extraction",
    description: "We manufacture high-durability Mill Liners and impact bars that provide unmatched wear resistance for global mining operations. Our parts are designed to survive the most extreme crushing and grinding environments.",
    image: "/images/image 3.png",
    specs: [
      { label: "Hardness", value: "Custom Shore Units" },
      { label: "Tear Strength", value: "80 Kg/cm" },
      { label: "Analytics", value: "MillTraj™ Optimized" }
    ]
  },
  water: {
    title: "Potable Water & Desalination",
    tagline: "Sustaining Purity through Advanced Seals",
    description: "We manufacture WRAS-approved potable water seals designed to withstand high pressure and ensure the safe transport of essential water resources across modern infrastructure.",
    image: "/images/image 4.png",
    specs: [
      { label: "Certification", value: "WRAS Approved" },
      { label: "Standard", value: "BS EN 681-1" },
      { label: "Temp Rating", value: "60°C Operating" }
    ]
  },
  "oil-gas": {
    title: "Oil & Gas",
    tagline: "Corrosion-Proofing Global Energy Hubs",
    description: "We provide specialized rubber lining for Flue Gas Desulfurization (FGD) and corrosive chemical handling, ensuring maximum safety in high-risk energy zones.",
    image: "/images/image 5.png",
    specs: [
      { label: "Material", value: "Chloro / Bromo Butyl" },
      { label: "Resistance", value: "Acid Matrix Corrosive" },
      { label: "Application", value: "FGD Specialists" }
    ]
  },
  agri: {
    title: "Agriculture",
    tagline: "Next-Gen Resilience for Modern Farming",
    description: "We manufacture high-precision rubber components that meet global food safety standards. Our parts are designed for extreme agricultural environments and heavy-duty machinery.",
    image: "/images/image 1.png",
    specs: [
      { label: "Safety", value: "Food-Grade FDA" },
      { label: "Weathering", value: "UV Optimized" },
      { label: "Durability", value: "Micro-Level Precise" }
    ]
  },
  "material-handling": {
    title: "Other Industries",
    tagline: "Advanced Polymer Solutions for Global Enterprises",
    description: "We provide high-strength adhesives and impact protection for specialized industries including Staple Fiber, Caustic Soda, and Fertilizer plants. Our products are engineered for extreme chemical and wear resistance.",
    image: "https://images.unsplash.com/photo-1542385151-efd9000785a0?auto=format&fit=crop&q=80&w=1200",
    specs: [
      { label: "Adhesive", value: "Arul Bond CV720" },
      { label: "Impact Tech", value: "UHMWPE / Rubber" },
      { label: "Lagging", value: "92% Alumina Ceramic" }
    ]
  }
};

export function IndustryDetail() {
  const { id } = useParams();
  const data = id ? industryData[id] : null;

  if (!data) {
    return (
      <div className="pt-40 text-center font-bt-bold uppercase tracking-widest text-[#E31E24]">
          Sector Profile Not Found
      </div>
    );
  }

  return (
    <div className="bg-[#050A10] min-h-screen font-bt-regular overflow-x-hidden relative">
      {/* Immersive High Clarity Hero - RESTORED DARK THEME */}
      <div className="relative w-full h-[85vh] md:h-screen overflow-hidden">
          <ImageWithFallback 
              src={data.image}
              alt={data.title}
              className="w-full h-full object-cover"
          />
          
          {/* Previous Dark Gradient Anchor */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#050A10] via-transparent to-transparent opacity-70 pointer-events-none" />

          {/* Minimal Navigation & Header Link - Restored Theme */}
          <div className="absolute top-12 left-12 z-10">
              <Link to="/industries" className="inline-flex items-center gap-3 group text-white/50 hover:text-white transition-all bg-black/30 backdrop-blur-md px-6 py-4 rounded-full border border-white/10 shadow-2xl">
                  <ArrowLeft className="w-5 h-5 transition-transform group-hover:-translate-x-2" />
                  <span className="text-[10px] font-bt-bold uppercase tracking-[0.4em]">Portfolio Index</span>
              </Link>
          </div>

          {/* Clean Floating Title - SINGLE LINE MINIMALIST - LOWER & BIGGER */}
          <div className="absolute bottom-16 left-12 z-10 overflow-visible">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
              >
                  <h1 className="text-3xl md:text-5xl font-bt-headline text-white uppercase tracking-widest drop-shadow-2xl whitespace-nowrap">
                      {data.title}
                  </h1>
              </motion.div>
          </div>
      </div>

      {/* Technical Overview Hub - REDUCED POINT-BASED LAYOUT */}
      <div className="bg-white py-32 border-t border-slate-100">
          <div className="max-w-[1400px] mx-auto px-8 md:px-16 animate-in fade-in duration-1000">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start pt-12">
                  {/* Bio Description Points */}
                  <div className="space-y-8 text-slate-900">
                      <div className="flex items-center gap-4">
                         <div className="w-8 h-[1px] bg-[#E31E24]" />
                         <span className="text-[9px] font-bt-bold text-slate-400 uppercase tracking-[0.4em]">{data.tagline}</span>
                      </div>
                      
                      <div className="space-y-6">
                          <p className="text-base md:text-xl font-bt-headline text-slate-900 leading-tight uppercase tracking-tight">
                             Manufacturing Highlights:
                          </p>
                          <ul className="space-y-4 text-slate-500 text-[13px] md:text-base font-mont-regular list-none pl-0">
                              <li className="flex items-start gap-4">
                                  <div className="w-1.5 h-1.5 rounded-full bg-[#E31E24] mt-2 flex-shrink-0" />
                                  <span className="italic leading-relaxed">"We make very strong and reliable rubber parts for aircraft and military equipment."</span>
                              </li>
                              <li className="flex items-start gap-4">
                                  <div className="w-1.5 h-1.5 rounded-full bg-[#E31E24] mt-2 flex-shrink-0" />
                                  <span className="italic leading-relaxed">"We are a certified company known for making high-quality parts that work in extreme conditions."</span>
                              </li>
                          </ul>
                      </div>
                  </div>

                  {/* Specifications Grid - SINGLE ROW ON DESKTOP */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12">
                      {data.specs.map((spec: any, i: number) => (
                         <div key={i} className="flex flex-col border-l border-slate-100 pl-6 py-1 bg-slate-50/30 rounded-r-2xl transition-all hover:bg-white hover:shadow-lg group">
                            <span className="text-[9px] font-bt-bold text-slate-400 uppercase tracking-[0.4em] mb-4 group-hover:text-[#E31E24] transition-colors">{spec.label}</span>
                            <span className="text-base md:text-lg font-bt-bold text-slate-900 uppercase tracking-tight">{spec.value}</span>
                         </div>
                      ))}

                      {/* Certification Badge Support - Spans Full Row */}
                      <div className="col-span-1 sm:col-span-2 lg:col-span-3 flex items-center gap-5 p-6 rounded-[2.5rem] bg-slate-50 border border-slate-100 mt-6 transition-all hover:border-slate-200">
                          <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-[#E31E24] shadow-sm border border-slate-100">
                              <ShieldCheck className="w-6 h-6" />
                          </div>
                          <div className="flex-1">
                              <div className="text-[10px] font-bt-bold text-slate-900 uppercase tracking-widest leading-none mb-1">Cemilac Approved</div>
                              <div className="text-[8px] font-bt-bold text-slate-400 uppercase tracking-[0.4em]">Global Benchmark System</div>
                          </div>
                      </div>
                  </div>
              </div>
          </div>
      </div>
    </div>
  );
}
