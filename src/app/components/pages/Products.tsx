import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Car, Plane, Settings, ShieldCheck, Zap, Database, CheckCircle2, 
  Factory, Waves, Layers, Beaker, Truck, Drill, Globe, Users, 
  History, BarChart3, Microscope, FileText, ChevronRight, LayoutGrid, Star
} from "lucide-react";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { Link } from "react-router";
import PixelCard from "../ui/PixelCard";
import { Carousel } from "../ui/Carousel";
import BlurText from "../ui/BlurText";

type Category = "All" | "Aerospace & Defence" | "Automobile & OEM" | "Mining" | "Water Desalination" | "Oil & Gas" | "Agriculture" | "Other Industries";

interface ProductItem {
  name: string;
  category: Category;
  image: string;
  desc: string;
  tags: string[];
}

const productGallery: ProductItem[] = [
  {
    name: "Varunastra Grid Separator",
    category: "Aerospace & Defence",
    image: "/images/pa1.png",
    desc: "Propulsion system component for heavy-weight torpedoes. Specialized polymer with extreme insulation resistance.",
    tags: ["Defense", "High-Voltage"]
  },
  {
    name: "Arul Impact Bars (UHMWPE)",
    category: "Other Industries",
    image: "/images/pa2.png",
    desc: "UHMWPE top coat logic for material transfer points. Absorbs massive kinetic energy.",
    tags: ["Bulk Handling", "Logistics"]
  },
  {
    name: "Ceramic Pulley Lagging",
    category: "Other Industries",
    image: "/images/pa3.png",
    desc: "92% Alumina tiles embedded in rubber sheets to prevent conveyor belt slippage.",
    tags: ["Conveyor", "Durability"]
  },
  {
    name: "TVSM Air Intake Boots",
    category: "Automobile & OEM",
    image: "/images/pa4.png",
    desc: "IATF-16949 compliant components for global heavy-vehicle and 2-wheeler leaders.",
    tags: ["Auto OEM", "IATF"]
  },
  {
    name: "Arul Bond CV720 Adhesive",
    category: "Other Industries",
    image: "/images/pa5.png",
    desc: "High-strength industrial adhesive for staple fiber and caustic soda plants.",
    tags: ["Chemical", "Binding"]
  },
  {
    name: "Mill Liners (Shell Plate)",
    category: "Mining",
    image: "/images/pa6.png",
    desc: "Rubber-steel composite liners designed via MillTraj simulation for maximum throughput.",
    tags: ["Mining", "Steel Lined"]
  },
  {
    name: "TVSM OUTLET",
    category: "Automobile & OEM",
    image: "/images/pa7.png",
    desc: "Precision-engineered outlet systems for internal combustion engines.",
    tags: ["Auto OEM", "Precision"]
  },
  {
    name: "BAND HEAD LAMP",
    category: "Automobile & OEM",
    image: "/images/pa8.png",
    desc: "Heat-resistant silicone and rubber bands for specialized lighting fixtures.",
    tags: ["Lighting", "Heat Resistant"]
  },
  {
    name: "CARCLO ROLLERS",
    category: "Other Industries",
    image: "/images/pa9.png",
    desc: "High-durability rollers for industrial printing and manufacturing lines.",
    tags: ["Industrial", "Rollers"]
  },
  {
    name: "TVSM WHEEL HUB",
    category: "Automobile & OEM",
    image: "/images/pa10.png",
    desc: "Critical sealing components for heavy-duty wheel hub assemblies.",
    tags: ["Seals", "Heavy Duty"]
  },
  {
    name: "TVSM VIBRATION PAD",
    category: "Automobile & OEM",
    image: "/images/pa11.png",
    desc: "Damping pads for noise and vibration reduction in automotive chassis.",
    tags: ["Damping", "NVH Control"]
  },
  {
    name: "ADITYA BIRLA SEALS",
    category: "Other Industries",
    image: "/images/pa12.png",
    desc: "Critical sealing solutions for corrosive chemical processing environments.",
    tags: ["Aditya Birla", "Chemical"]
  },
  {
    name: "PARKER SEALS & ORINGS",
    category: "Other Industries",
    image: "/images/pa13.png",
    desc: "Premium hydraulic and pneumatic sealing components for industrial machinery.",
    tags: ["Parker", "Hydraulic"]
  },
  {
    name: "WOLVOIL-AVTEC BELLOW & GASKET",
    category: "Automobile & OEM",
    image: "/images/pa14.png",
    desc: "High-precision components for automotive hydraulic and steering systems.",
    tags: ["Wolvoil", "OEM"]
  },
  {
    name: "AFTER MARKET BRAKE ASSEMBLY",
    category: "Automobile & OEM",
    image: "/images/pa15.png",
    desc: "Complete brake assembly systems for long-cycle reliability in secondary markets.",
    tags: ["Brakes", "Aftermarket"]
  },
  {
    name: "AFTER MARKET SILENT BLOC",
    category: "Automobile & OEM",
    image: "/images/pa16.png",
    desc: "High-durability silent blocks for suspension and chassis vibration control.",
    tags: ["Suspension", "NVH"]
  },
  {
    name: "FILTER GASKET",
    category: "Automobile & OEM",
    image: "/images/pa17.png",
    desc: "Chemical-resistant gaskets for industrial filtration and processing plants.",
    tags: ["Filtration", "Seals"]
  },
  {
    name: "FILLING SHOE",
    category: "Other Industries",
    image: "/images/pa18.png",
    desc: "Technical components for pharmaceutical and material filling systems.",
    tags: ["Filling", "Pharma"]
  },
  {
    name: "WEAR PAD",
    category: "Mining",
    image: "/images/pa19.png",
    desc: "Extreme-wear resistant pads for material handling and infrastructure protection.",
    tags: ["Abrasion", "Lining"]
  },
  {
    name: "CERAMIC HOSE",
    category: "Other Industries",
    image: "/images/pa20.png",
    desc: "Advance ceramic-lined hoses for handling extremely abrasive slurries and powders.",
    tags: ["Ceramic", "High-Wear"]
  },
  {
    name: "CERAMIC HOSE",
    category: "Other Industries",
    image: "/images/pa21.png",
    desc: "Technical ceramic hose variants for specialized industrial flow systems.",
    tags: ["Innovation", "Fluid Handling"]
  },
  {
    name: "GRID SEPARATOR",
    category: "Other Industries",
    image: "/images/pa22.png",
    desc: "Precision separator grids for high-voltage and defense applications.",
    tags: ["Defense", "Precision"]
  },
  {
    name: "DUAL HARDNESS GASKET FOR DI PIPES",
    category: "Water Desalination",
    image: "/images/pa23.png",
    desc: "Engineered dual-component gaskets for Ductile Iron piping systems. Ensures zero-leakage in high-pressure water mains.",
    tags: ["Water", "Seals"]
  },
  {
    name: "VALVE",
    category: "Water Desalination",
    image: "/images/pa24.png",
    desc: "Precision molded rubber components for water control valves and desalination plant systems.",
    tags: ["Fluid Control", "Molded"]
  },
  {
    name: "RUBBER O-RINGS",
    category: "Water Desalination",
    image: "/images/pa25.png",
    desc: "Standard and custom sized rubber O-rings for sealing critical joints in water treatment infrastructure.",
    tags: ["Sealing", "Standard"]
  },
  {
    name: "RUBBER WEDGE",
    category: "Water Desalination",
    image: "/images/pa26.png",
    desc: "Specialized rubber wedges for sealing gate valves and large diameter water pipes.",
    tags: ["Infrastructure", "Valves"]
  },
  {
    name: "FLANGE RUBBER GASKET",
    category: "Water Desalination",
    image: "/images/pa27.png",
    desc: "Full-face and ring-type flange gaskets for heavy-duty water line connections.",
    tags: ["Piping", "Pressure"]
  },
];

export function Products() {
  const [activeTab, setActiveTab] = useState("showcase");
  const [galleryFilter, setGalleryFilter] = useState<Category>("All");

  const menuItems = [
    { id: "showcase", label: "Visual Showcase", icon: LayoutGrid },
    { id: "overview", label: "Corporate Overview", icon: History },
    { id: "technical", label: "R&D & Quality", icon: Beaker },
  ];

  const filteredProducts = productGallery.filter(p => galleryFilter === "All" || p.category === galleryFilter);

  const categories: Category[] = ["All", "Aerospace & Defence", "Automobile & OEM", "Mining", "Water Desalination", "Oil & Gas", "Agriculture", "Other Industries"];

  return (
    <div className="bg-[#030303] text-white min-h-screen pt-32 pb-24 font-bt-regular overflow-x-hidden relative">
      {/* Background Glows */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-primary/10 blur-[120px] rounded-full -z-10" />
      <div className="absolute top-1/2 right-1/4 w-[400px] h-[400px] bg-secondary/10 blur-[100px] rounded-full -z-10" />
      
      <div className="max-w-[1400px] mx-auto px-4 md:px-8">
        
        {/* Presentation Header - Futuristic Redesign */}
        <div className="mb-20 text-center relative">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-white/5 backdrop-blur-md text-primary text-[10px] font-bt-bold uppercase tracking-[0.4em] mb-10 border border-primary/20 shadow-[0_0_20px_rgba(0,240,255,0.1)]"
          >
            <Zap className="w-3 h-3 animate-pulse" />
            An Arul Group Presentation 2026
          </motion.div>
          
          <div className="flex flex-col items-center justify-center">
            <BlurText
              text="Innovating Connections,"
              delay={120}
              animateBy="words"
              direction="top"
              className="text-4xl md:text-8xl font-bt-headline leading-[0.85] tracking-tighter uppercase text-primary drop-shadow-[0_0_30px_rgba(0,240,255,0.3)]"
              stepDuration={0.4}
            />
            <BlurText
              text="Building Excellence"
              delay={300}
              animateBy="words"
              direction="top"
              className="text-4xl md:text-8xl font-bt-headline leading-[0.85] tracking-tighter uppercase text-white mt-2"
              stepDuration={0.4}
            />
          </div>
          <p className="text-slate-400 font-mont-regular text-lg max-w-2xl mx-auto leading-relaxed mt-10">
            A visual showcase of our specialized rubber and polymer formulations. Visualizing technical mastery across elite industrial sectors through a lens of innovation.
          </p>
        </div>

        {/* Primary Navigation - Futuristic Glass Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-20">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex items-center gap-3 px-10 py-5 rounded-2xl text-[10px] font-bt-bold uppercase tracking-widest transition-all relative group overflow-hidden ${
                activeTab === item.id 
                ? "bg-primary text-black shadow-[0_0_30px_rgba(0,240,255,0.4)] scale-105" 
                : "bg-white/5 text-slate-400 border border-white/10 hover:border-primary/50 hover:text-white"
              }`}
            >
              <item.icon className={`w-4 h-4 transition-transform group-hover:scale-110 ${activeTab === item.id ? "text-black" : "text-primary"}`} />
              <span className="relative z-10">{item.label}</span>
              {activeTab !== item.id && (
                <div className="absolute inset-0 bg-gradient-to-r from-primary/0 via-primary/5 to-primary/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
              )}
            </button>
          ))}
        </div>

        {/* Content Area */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -40 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            {activeTab === "showcase" && (
              <div className="space-y-24">
                  {/* Visual Showcase Gallery */}
                  <div className="space-y-12 mt-12">
                    {/* Gallery Filters - Glassmorphic Sticky Bar */}
                    <div className="flex flex-wrap items-center justify-center gap-3 bg-white/5 backdrop-blur-xl p-4 rounded-3xl border border-white/10 sticky top-32 z-40 shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
                        {categories.map((cat) => (
                          <button
                            key={cat}
                            onClick={() => setGalleryFilter(cat)}
                            className={`px-8 py-3.5 rounded-2xl text-[10px] font-bt-headline uppercase tracking-tighter transition-all relative overflow-hidden group ${
                              galleryFilter === cat 
                              ? "bg-primary text-black shadow-[0_0_20px_rgba(0,240,255,0.3)]" 
                              : "text-slate-400 hover:text-white bg-white/5 border border-transparent hover:border-primary/30"
                            }`}
                          >
                            {cat}
                          </button>
                        ))}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        <AnimatePresence mode="popLayout">
                          {filteredProducts.map((product, idx) => (
                            <motion.div
                              layout
                              key={product.name}
                              initial={{ opacity: 0, scale: 0.9, y: 20 }}
                              animate={{ opacity: 1, scale: 1, y: 0 }}
                              exit={{ opacity: 0, scale: 0.8 }}
                              transition={{ duration: 0.4, delay: idx * 0.05 }}
                              className="group flex flex-col bg-white/5 backdrop-blur-lg border border-white/10 rounded-[2.5rem] overflow-hidden hover:border-primary/50 hover:shadow-[0_0_40px_rgba(0,240,255,0.15)] transition-all duration-500"
                            >
                              <div className="relative aspect-[4/5] bg-white/5 overflow-hidden">
                                <ImageWithFallback
                                  src={product.image}
                                  alt={product.name}
                                  className="w-full h-full object-contain p-8 group-hover:scale-110 transition-transform duration-700 grayscale-[0.5] group-hover:grayscale-0"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#030303] via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
                                
                                <div className="absolute inset-0 flex flex-col justify-end p-8 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                                  <div className="flex flex-wrap gap-2">
                                    {product.tags.map(tag => (
                                      <span key={tag} className="text-[7px] font-bt-bold uppercase bg-primary/20 backdrop-blur-md text-primary px-3 py-1 rounded-full border border-primary/30">
                                        {tag}
                                      </span>
                                    ))}
                                  </div>
                                </div>
                                <div className="absolute top-6 right-6 w-8 h-8 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0">
                                  <ChevronRight className="w-4 h-4 text-primary" />
                                </div>
                              </div>
                              <div className="p-8 space-y-3 text-left h-full flex flex-col relative">
                                <span className="text-[9px] font-bt-bold uppercase tracking-[0.2em] text-primary block mb-1">{product.category}</span>
                                <h3 className="text-xl font-bt-headline uppercase tracking-tighter text-white leading-tight group-hover:text-primary transition-colors">{product.name}</h3>
                                <p className="text-sm font-mont-regular text-slate-400 leading-relaxed line-clamp-2 mt-auto">{product.desc}</p>
                                
                                {/* Hover Gradient Line */}
                                <div className="absolute bottom-0 left-0 w-0 h-1 bg-primary group-hover:w-full transition-all duration-700" />
                              </div>
                            </motion.div>
                          ))}
                        </AnimatePresence>
                    </div>
                  </div>
                 {/* Industries We Serve Section - Futuristic Redesign */}
                 <div className="bg-[#0a0a0a] rounded-[5rem] p-12 md:p-24 text-white relative overflow-hidden group border border-white/5">
                    <div className="absolute top-0 right-0 w-2/3 h-full bg-secondary/5 blur-[150px] -mr-32" />
                    <div className="absolute bottom-0 left-0 w-1/3 h-full bg-primary/5 blur-[150px] -ml-32" />
                    
                    <div className="grid lg:grid-cols-2 gap-20 items-center relative z-10">
                        <div className="space-y-10 text-left">
                            <div className="flex items-center gap-4">
                                <div className="h-0.5 w-12 bg-primary" />
                                <span className="text-primary font-bt-bold text-xs uppercase tracking-[0.4em]">Sector Mastery</span>
                            </div>
                            <div className="flex flex-col items-start font-bt-headline">
                                <BlurText
                                   text="Global Industries We"
                                   delay={120}
                                   animateBy="words"
                                   direction="top"
                                   className="text-4xl md:text-7xl uppercase tracking-tighter text-white"
                                   stepDuration={0.4}
                                />
                                <BlurText
                                   text="Transform"
                                   delay={300}
                                   animateBy="words"
                                   direction="top"
                                   className="text-4xl md:text-7xl uppercase tracking-tighter text-secondary mt-2 drop-shadow-[0_0_20px_rgba(176,38,255,0.3)]"
                                   stepDuration={0.4}
                                />
                            </div>
                            <p className="text-lg text-slate-400 font-mont-regular max-w-xl leading-relaxed">
                                Precision-engineered polymer solutions and rubber lining expertise, protecting mission-critical assets across seven core technical sectors with futuristic material science.
                            </p>
                            <div className="flex gap-12 border-t border-white/10 pt-10">
                                <div className="space-y-2">
                                    <div className="text-4xl font-bt-headline text-primary tracking-tighter">46+</div>
                                    <div className="text-[9px] font-bt-bold uppercase text-slate-500 tracking-widest leading-tight">Years of <br /> Industrial Trust</div>
                                </div>
                                <div className="space-y-2">
                                    <div className="text-4xl font-bt-headline text-secondary tracking-tighter">600+</div>
                                    <div className="text-[9px] font-bt-bold uppercase text-slate-500 tracking-widest leading-tight">Elite <br /> Engineer Force</div>
                                </div>
                            </div>
                        </div>
                        <div className="bg-white/5 border border-white/10 p-12 rounded-[4rem] flex flex-col gap-6 backdrop-blur-3xl shadow-2xl text-left relative group/benchmarks">
                            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 opacity-0 group-hover/benchmarks:opacity-100 transition-opacity duration-700" />
                            <h4 className="text-xl font-bt-regular uppercase text-white mb-4 border-l-4 border-primary pl-6 tracking-[0.1em] relative z-10">Technical Benchmarks</h4>
                            {[
                                { text: "Wear & Corrosion Liner Experts", icon: ShieldCheck },
                                { text: "IATF Certified R&D Lab Approved", icon: CheckCircle2 },
                                { text: "Defence Grade Propulsion Systems", icon: Star },
                                { text: "Aero & Defense Insulation (Hal)", icon: Plane }
                            ].map((item, i) => (
                                <div key={i} className="flex items-center gap-4 text-[11px] font-bt-bold uppercase tracking-widest text-slate-400 group/item hover:text-white transition-all relative z-10">
                                    <item.icon className="w-4 h-4 text-primary group-hover/item:scale-125 transition-transform" /> {item.text}
                                </div>
                            ))}
                        </div>
                    </div>
                 </div>
              </div>
            )}

            {activeTab === "overview" && (
              <div className="grid lg:grid-cols-2 gap-12 items-stretch">
                <div className="bg-white/5 backdrop-blur-xl p-12 rounded-[3.5rem] border border-white/10 shadow-2xl relative overflow-hidden group text-left">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 blur-[80px] -mr-32 -mt-32" />
                  <History className="w-12 h-12 text-primary mb-8" />
                  <h2 className="text-4xl font-bt-regular uppercase mb-8 border-l-4 border-secondary pl-6 text-primary tracking-[0.1em]">Our Legacy</h2>
                  <div className="space-y-6 text-slate-400 font-mont-regular leading-relaxed text-lg italic">
                    <p>
                      Founded in <span className="text-white font-bt-bold">1978</span>, <span className="text-secondary font-bt-bold not-italic underline decoration-white/20">ARUL POLYMERS</span> was one of India's early pioneers in understanding the multi-billion dollar impact of Corrosion and Abrasion. 
                    </p>
                    <p>
                      In <span className="text-white font-bt-bold">1998</span>, ARUL POLYMERS was established to support compounding & calendering, becoming a global leader in Molded components for Automotive and Aerospace.
                    </p>
                  </div>
                  <div className="mt-12 grid grid-cols-2 gap-8">
                    <div className="p-8 bg-white/5 rounded-3xl border border-white/10 flex flex-col justify-center group/stat">
                      <div className="text-4xl font-bt-regular text-primary tracking-tighter group-hover:scale-110 transition-transform">600+</div>
                      <div className="text-[9px] font-bt-bold text-slate-500 uppercase tracking-widest mt-2 leading-tight">Dedicated force</div>
                    </div>
                    <div className="p-8 bg-white/5 rounded-3xl border border-white/10 flex flex-col justify-center group/stat">
                      <div className="text-4xl font-bt-regular text-secondary tracking-tighter group-hover:scale-110 transition-transform">46Yrs</div>
                      <div className="text-[9px] font-bt-bold text-slate-500 uppercase tracking-widest mt-2 leading-tight">Industrial presence</div>
                    </div>
                  </div>
                </div>

                <div className="bg-[#0a0a0a] p-12 rounded-[3.5rem] border border-white/5 text-white flex flex-col justify-between relative overflow-hidden group text-left shadow-2xl">
                   <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" />
                   <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-secondary/5 to-transparent" />
                   <Globe className="w-12 h-12 text-secondary mb-8 relative z-10" />
                   <h2 className="text-4xl font-bt-regular uppercase mb-8 border-l-4 border-primary pl-6 relative z-10 tracking-[0.1em]">Global Footprint</h2>
                   <div className="relative z-10">
                    <p className="text-slate-400 font-mont-regular mb-10 max-w-sm text-lg leading-relaxed">Extending operations to key regions, fostering partnerships across 4 continents with futuristic supply chain integration.</p>
                     <div className="grid grid-cols-3 gap-6">
                      {["Thailand", "Indonesia", "Bangladesh", "U.A.E", "Qatar", "Jordan", "Italy", "Senegal", "Congo"].map((country) => (
                        <div key={country} className="flex flex-col gap-2 group/flag cursor-default">
                          <div className="h-0.5 w-full bg-white/10 group-hover/flag:bg-secondary group-hover/flag:shadow-[0_0_10px_rgba(176,38,255,0.5)] transition-all duration-500" />
                          <span className="text-[9px] font-bt-bold uppercase tracking-widest text-slate-500 group-hover/flag:text-white transition-colors">{country}</span>
                        </div>
                      ))}
                    </div>
                   </div>
                </div>
              </div>
            )}

            {activeTab === "technical" && (
                <div className="space-y-12">
                   <div className="bg-[#0a0a0a] p-12 rounded-[4rem] border border-white/10 shadow-3xl text-left relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/5 blur-[120px] -z-0" />
                      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-16 px-4 relative z-10">
                         <div>
                            <div className="flex items-center gap-4 mb-4">
                                <div className="h-0.5 w-12 bg-secondary" />
                                <span className="text-secondary font-bt-bold text-xs uppercase tracking-[0.4em]">Validation Science</span>
                            </div>
                            <h2 className="text-5xl font-bt-headline uppercase text-white tracking-tighter">Research & <span className="text-primary drop-shadow-[0_0_15px_rgba(0,240,255,0.3)]">Quality</span></h2>
                         </div>
                          <div className="mt-8 md:mt-0 flex gap-4">
                            <div className="p-6 bg-white/5 border border-white/10 backdrop-blur-md rounded-3xl text-center min-w-[140px] shadow-sm group hover:border-primary/50 transition-colors">
                                <div className="text-lg font-bt-bold text-white uppercase group-hover:text-primary">Physical</div>
                                <div className="text-[9px] font-bt-bold text-primary uppercase tracking-[0.2em] mt-1">Lab View</div>
                            </div>
                            <div className="p-6 bg-white/5 border border-white/10 backdrop-blur-md rounded-3xl text-center min-w-[140px] shadow-sm group hover:border-secondary/50 transition-colors">
                                <div className="text-lg font-bt-bold text-white uppercase group-hover:text-secondary">Chemical</div>
                                <div className="text-[9px] font-bt-bold text-secondary uppercase tracking-[0.2em] mt-1">Lab View</div>
                            </div>
                         </div>
                      </div>
                      
                      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
                          {[
                            { title: "Mooney Viscometer", use: "Flow Characteristics (ASTM-D3346)" },
                            { title: "Rheometer", use: "Cure & Safety Regions (ASTM-D5289)" },
                            { title: "Universal Testing", use: "Tensile & Adhesion (ASTM-D412)" },
                            { title: "Video Measuring", use: "Precision Dim. Inspection" }
                          ].map(lab => (
                            <div key={lab.title} className="p-10 bg-white/5 backdrop-blur-md rounded-[3.5rem] border border-white/5 group hover:bg-white/10 hover:border-primary/30 transition-all duration-500 shadow-sm hover:shadow-2xl">
                               <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-secondary mb-8 shadow-sm group-hover:scale-110 group-hover:text-primary transition-all">
                                  <Microscope className="w-6 h-6" />
                               </div>
                               <h4 className="text-xl font-bt-regular uppercase mb-4 text-white tracking-[0.05em]">{lab.title}</h4>
                               <p className="text-[10px] font-bt-bold text-slate-500 uppercase tracking-widest leading-relaxed group-hover:text-slate-400 transition-colors">{lab.use}</p>
                            </div>
                          ))}
                      </div>
                   </div>

                   <div className="bg-[#0a0a0a] p-12 rounded-[4rem] text-white text-left border border-white/5 relative overflow-hidden group">
                      <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
                      <div className="grid lg:grid-cols-2 gap-20 items-center relative z-10">
                        <div className="space-y-8">
                            <h3 className="text-5xl font-bt-headline uppercase tracking-tighter text-primary">Verification <br /> <span className="text-white">Systems</span></h3>
                             <div className="space-y-8">
                                <div className="flex gap-6 items-start group/item">
                                    <div className="w-14 h-14 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center text-secondary shadow-inner group-hover/item:border-secondary/50 transition-all">
                                        <BarChart3 className="w-7 h-7" />
                                    </div>
                                    <div>
                                        <h5 className="text-[11px] font-bt-bold uppercase tracking-widest text-secondary mb-2">Muffle Furnace</h5>
                                        <p className="text-sm text-slate-400 font-mont-regular max-w-sm">Ash content inspection (ASTM-D4574) for Carbon and Rubber Purity validation with real-time analytics.</p>
                                    </div>
                                 </div>
                                <div className="flex gap-6 items-start group/item">
                                    <div className="w-14 h-14 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center text-primary shadow-inner group-hover/item:border-primary/50 transition-all">
                                        <Zap className="w-7 h-7" />
                                    </div>
                                    <div>
                                        <h5 className="text-[11px] font-bt-bold uppercase tracking-widest text-primary mb-2">Flash Point</h5>
                                        <p className="text-sm text-slate-400 font-mont-regular max-w-sm">Processing Oil safety and fire point validation (IS: 1209) ensuring zero-failure benchmarks.</p>
                                    </div>
                                </div>
                            </div>
                         </div>
                        <div className="bg-white/5 border border-white/10 p-12 rounded-[4rem] relative overflow-hidden backdrop-blur-3xl shadow-3xl">
                           <div className="absolute top-0 right-0 p-8 border-b border-l border-white/10 text-[9px] font-bt-bold uppercase tracking-[0.5em] text-slate-500">ISO 9001:2015</div>
                           <h4 className="text-2xl font-bt-regular uppercase mb-10 text-white tracking-[0.05em]">Continuous Process</h4>
                           <ul className="space-y-8">
                              {[
                                "Replacing Powders with Granular Chemicals",
                                "Automated Chemical Weighing Systems",
                                "Bar-coding for 100% Traceability Control"
                              ].map(check => (
                                <li key={check} className="flex items-center gap-4 text-[11px] font-bt-bold uppercase tracking-widest text-slate-400 hover:text-white transition-colors cursor-default">
                                   <div className="w-2 h-2 rounded-full bg-secondary shadow-[0_0_10px_rgba(176,38,255,0.8)] animate-pulse" /> {check}
                                </li>
                              ))}
                           </ul>
                        </div>
                      </div>
                   </div>
                </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Global Presentation Footer */}
         <div className="mt-32 pt-20 border-t border-white/10 text-center space-y-12 relative overflow-hidden">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-primary to-transparent opacity-50" />
            
            <div className="flex flex-col items-center gap-8">
                <p className="text-slate-500 font-bt-bold text-[10px] uppercase tracking-[0.3em]">Can't find a specific product?</p>
                <Link 
                    to="/connect"
                    className="inline-flex items-center gap-4 px-12 py-6 bg-white/5 border border-primary/30 rounded-2xl shadow-[0_0_20px_rgba(0,240,255,0.1)] text-[10px] font-bt-bold text-primary uppercase tracking-[0.4em] hover:bg-primary hover:text-black hover:shadow-[0_0_40px_rgba(0,240,255,0.4)] transition-all duration-500 group"
                >
                    <FileText className="w-4 h-4 group-hover:scale-110 transition-transform" />
                    Report Issue for products page
                </Link>
            </div>
            
            <div className="flex flex-wrap justify-center gap-6">
                <div className="px-10 py-5 bg-white/5 border border-white/10 rounded-full shadow-2xl text-[10px] font-bt-bold text-primary uppercase tracking-[0.3em] backdrop-blur-md">
                    Arul Polymers Unit-I
                </div>
                <div className="px-10 py-5 bg-white/5 border border-white/10 rounded-full shadow-2xl text-[10px] font-bt-bold text-secondary uppercase tracking-[0.3em] backdrop-blur-md">
                    Arul Polymers Unit-II
                </div>
            </div>
            
            <div className="pt-10 border-t border-white/5 space-y-4">
              <p className="text-[11px] text-slate-500 font-mont-bold uppercase tracking-[0.6em] opacity-80 text-center">
                Empowering Industry <span className="text-primary">Through Innovation</span>
              </p>
              <p className="text-[9px] text-slate-600 font-mont-regular uppercase tracking-[0.2em] text-center">
                © 2026 Arul Group of Companies · All Rights Reserved
              </p>
            </div>
        </div>
      </div>
    </div>
  );
}
