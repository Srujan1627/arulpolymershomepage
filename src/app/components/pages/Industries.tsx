import { motion } from "motion/react";
import { 
  Car, Pickaxe, Droplets, Plane, Fuel, Sprout, LayoutGrid, Award, 
  ShieldCheck, Zap, Cpu, CheckCircle2, Factory, 
  ChevronRight, Globe2,
  Globe, Compass, ArrowUpRight, Beaker
} from "lucide-react";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import BlurText from "../ui/BlurText";
import { HandWrittenTitle } from "../ui/hand-writing-text";
import { AnimatedUnderline } from "../ui/animated-underline";
import ExpandCards from "../ui/expand-cards";
import CountUp from "react-countup";
import PixelCard from "../ui/PixelCard";
import { ImageAutoSlider } from "../ui/image-auto-slider";

export function Industries() {
    const fadeIn = {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: { duration: 0.8 }
    };

    const industries = [
        { 
            id: "industry-aerospace", 
            title: "Aerospace & Defence", 
            icon: <Plane className="w-6 h-6" />, 
            desc: "CEMILAC & DGAQA approved. Engineering critical homing head separators for VARUNASTRA torpedoes.",
            specs: ["CEMILAC Approved", "DGAQA Certified", ">550 MΩ Insulation"],
            clients: ["HAL", "BDL", "BEL", "BEML"],
            color: "#E31E24", 
            image: "https://images.unsplash.com/photo-1540962351504-03099e0a754b?auto=format&fit=crop&q=80&w=1200" 
        },
        { 
            id: "industry-automobile", 
            title: "Automobile & OEM", 
            icon: <Car className="w-6 h-6" />, 
            desc: "Precision engine mounts, gaskets, and specialized seals",
            specs: ["IATF 16949:2016", "ISO 9001:2015", "NBR+PVC Expert"],
            clients: ["TVS Motors", "Scania", "Volvo", "Bharat Benz"],
            color: "#0066FF", 
            image: "https://images.unsplash.com/photo-1581092580497-e0d23cb614c2?auto=format&fit=crop&q=80&w=1200" 
        },
        { 
            id: "industry-mining", 
            title: "Mining", 
            icon: <Pickaxe className="w-6 h-6" />, 
            desc: "Ball Mill Liners, impact bars, and heavy-duty wear protection",
            specs: ["MillTraj™ Analytics", "Ceramic (RBC) Liners", "80 Kg/cm Tear Strength"],
            clients: ["JSW Steel", "Jindal Steel", "AMNS India"],
            color: "#FF1A24", 
            image: "https://images.unsplash.com/photo-1578308818056-b0973b6a1524?auto=format&fit=crop&q=80&w=1200" 
        },
        { 
            id: "industry-water", 
            title: "Water Desalination", 
            icon: <Droplets className="w-6 h-6" />, 
            desc: "WRAS-approved potable water solutions and seals",
            specs: ["WRAS Approved", "BS EN 681-1", "60°C Temp Rating"],
            clients: ["Suez", "Veolia", "Wipro Water", "Ion Exchange"],
            color: "#0080B0", 
            image: "https://images.unsplash.com/photo-1447433589675-4aaa569f3e05?auto=format&fit=crop&q=80&w=1200" 
        },
        { 
            id: "industry-oil-gas", 
            title: "Oil & Gas", 
            icon: <Fuel className="w-6 h-6" />, 
            desc: "Advanced Chloro/Bromo Butyl lining for Flue Gas Desulfurization (FGD) and corrosive acid handling.",
            specs: ["Corrosive Protection", "FGD Specialists", "Acid Hose Design"],
            clients: ["Reliance Industries", "L&T", "Adani Power"],
            color: "#0F172A", 
            image: "https://images.unsplash.com/photo-1473215233158-b80c36f2e825?auto=format&fit=crop&q=80&w=1200" 
        },
        { 
            id: "industry-agri", 
            title: "Agriculture", 
            icon: <Sprout className="w-6 h-6" />, 
            desc: "High-durability molded components for modern farming machinery and food processing logistics.",
            specs: ["Weather Resistant", "Precision Molded", "Food-Grade Safe"],
            clients: ["TVS Agri", "BMM", "Local OEMs"],
            color: "#166534", 
            image: "https://images.unsplash.com/photo-1495107336059-ed25872736b1?auto=format&fit=crop&q=80&w=1200" 
        },
        { 
            id: "industry-material-handling", 
            title: "Other Industries", 
            icon: <LayoutGrid className="w-6 h-6" />, 
            desc: "Industry-leading Impact Bars and Arul Bond CV720 adhesives for staple fiber and caustic soda plants.",
            specs: ["Impact Bar Tech", "CV720 Adhesive", "Ceramic Lagging"],
            clients: ["Grasim", "Lenzing", "IFFCO", "Atul Ltd"],
            color: "#64748b", 
            image: "https://images.unsplash.com/photo-1542385151-efd9000785a0?auto=format&fit=crop&q=80&w=1200" 
        },
    ];

    return (
        <div className="bg-white text-slate-900 min-h-screen pt-32 pb-24 font-bt-regular overflow-x-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                
                {/* Hero Section */}
                {/* High Impact Hero Section */}
                <motion.div 
                    {...fadeIn} 
                    className="relative rounded-[5rem] overflow-hidden mb-32 bg-slate-900 selection:bg-red-500 selection:text-white"
                >
                    {/* Photo Background (User provided) */}
                    <div 
                        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-50 mix-blend-overlay"
                        style={{ backgroundImage: 'url("/images/hero-bg.jpg")' }}
                    />
                    
                    {/* Dotted Mesh Overlay */}
                    <div 
                        className="absolute inset-0 opacity-25 pointer-events-none" 
                        style={{ 
                            backgroundImage: 'radial-gradient(circle at 1.5px 1.5px, rgba(255,255,255,0.4) 1px, transparent 0)', 
                            backgroundSize: '24px 24px' 
                        }} 
                    />
                    
                    {/* Dark gradient overlay to ensure text readability */}
                    <div className="absolute inset-0 bg-gradient-to-br from-[#1e1e2e]/80 via-[#1e1e2e]/60 to-[#0f172a]/90" />
                    
                    {/* Decorative Glowing Orbs */}
                    <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[60%] bg-[#E31E24]/20 rounded-full blur-[120px] animate-pulse-glow" />
                    <div className="absolute -bottom-[20%] -right-[10%] w-[50%] h-[60%] bg-[#0066FF]/20 rounded-full blur-[120px] animate-pulse-glow" />

                    <div className="relative z-10 px-8 py-20 md:py-32 text-center">
                        <motion.div 
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-white/10 border border-white/20 text-white text-[11px] font-bt-bold uppercase tracking-[0.5em] mb-12 shadow-2xl backdrop-blur-md"
                        >
                            <div className="w-1.5 h-1.5 rounded-full bg-[#E31E24] animate-pulse" />
                            Global Industries We Transform
                        </motion.div>
                        
                        <motion.h1 
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                            className="text-4xl md:text-7xl font-bt-headline mb-10 leading-[1] tracking-tighter uppercase max-w-5xl mx-auto"
                        >
                            <span className="text-white">Industrial</span> <br /> 
                            <span className="bg-gradient-to-r from-[#FF1A24] to-[#0066FF] bg-clip-text text-transparent">Excellence</span> <span className="text-white">Redefined.</span>
                        </motion.h1>

                        <motion.p 
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.5 }}
                            className="text-lg md:text-2xl text-white/60 font-mont-regular leading-relaxed max-w-4xl mx-auto mb-20"
                        >
                            A cohesive force of dedicated professionals, skilled and unified in <br className="hidden md:block" /> driving industrial excellence.
                        </motion.p>

                        {/* Featured Industries Highlights */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto mt-16">
                            {[
                                { 
                                    title: "Automobile & OEM", 
                                    subtitle: "Automobile & OEM", 
                                    desc: "Precision engine mounts, gaskets, and specialized seals",
                                    icon: <Car className="w-6 h-6 text-[#E31E24]" />
                                },
                                { 
                                    title: "Mining & Mineral", 
                                    subtitle: "Mining & Mineral", 
                                    desc: "Ball Mill Liners, impact bars, and heavy-duty wear protection",
                                    icon: <Pickaxe className="w-6 h-6 text-[#0066FF]" />
                                },
                                {
                                    title: "Water Desalination",
                                    subtitle: "Water Desalination",
                                    desc: "WRAS-approved potable water solutions and seals",
                                    icon: <Droplets className="w-6 h-6 text-[#0080B0]" />
                                },
                                {
                                    title: "Power Plants (FGD)",
                                    subtitle: "Power Plants (FGD)",
                                    desc: "High-performance slurry pipes and chemical protection",
                                    icon: <Zap className="w-6 h-6 text-[#E31E24]" />
                                }
                            ].map((item, idx) => (
                                <motion.div 
                                    key={idx}
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    whileHover={{ y: -10, backgroundColor: 'rgba(255,255,255,0.08)' }}
                                    transition={{ delay: 0.5 + (idx * 0.1) }}
                                    className="p-8 rounded-[3rem] border border-white/10 bg-white/[0.03] backdrop-blur-xl transition-all group text-left flex flex-col h-full"
                                >
                                    <div className="w-14 h-14 rounded-[1.5rem] bg-white/5 border border-white/10 flex items-center justify-center mb-6 shadow-2xl group-hover:scale-110 transition-all duration-500 shrink-0">
                                        {item.icon}
                                    </div>
                                    <div className="space-y-4 flex-1">
                                        <div className="flex items-start gap-2">
                                            <div className="w-1 h-6 bg-gradient-to-b from-transparent via-[#E31E24] to-transparent rounded-full mt-1 shrink-0" />
                                            <div>
                                                <div className="text-[9px] font-bt-bold text-[#E31E24] uppercase tracking-[0.4em] mb-1 leading-tight">{item.title}</div>
                                                <div className="text-xl font-bt-bold text-white uppercase tracking-tight leading-none">{item.subtitle}</div>
                                            </div>
                                        </div>
                                        <p className="text-white/50 text-xs font-mont-regular leading-relaxed pl-3 mt-auto">
                                            {item.desc}
                                        </p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </motion.div>

                {/* Industry Cards Expansion */}
                <ExpandCards 
                    items={industries.map(item => ({
                        title: item.title,
                        description: item.desc,
                        link: `/products-photos?cat=${item.id.replace('industry-', '').replace('material-handling', 'other')}`
                    }))}
                />

                {/* Technical Prowess Section */}
                <motion.section {...fadeIn} className="mt-48">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
                        <div className="relative group">
                            {/* Abstract decorative element */}
                            <div className="absolute -top-10 -left-10 w-40 h-40 bg-[#0066FF]/25 rounded-full blur-3xl group-hover:bg-[#E31E24]/30 transition-colors duration-700" />
                            
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-50 border border-red-100 text-[#E31E24] text-[10px] font-bt-bold uppercase tracking-[0.2em] mb-6 relative z-10">
                                <Zap className="w-3 h-3" /> Technical Prowess
                            </div>
                            <h2 className="text-4xl md:text-6xl font-bt-headline text-slate-900 mb-12 uppercase tracking-tighter leading-none relative z-10 font-normal">
                                Manufacturing <br /> <span className="text-[#0066FF]">Mastery.</span>
                            </h2>
                            
                            <div className="grid grid-cols-2 gap-6 relative z-10">
                                {[
                                    { label: "Kneader Capacity", val: 190, unit: "T+", sub: "Monthly Yield", icon: <Factory className="w-4 h-4" /> },
                                    { label: "Hydraulic Press", val: 1000, unit: "T", sub: "Maximum Force", icon: <Cpu className="w-4 h-4" /> },
                                    { label: "Calendering Output", val: 200, unit: "T+", sub: "Sheet Precision", icon: <LayoutGrid className="w-4 h-4" /> },
                                    { label: "Skilled Force", val: 600, unit: "+", sub: "Professionals", icon: <Globe2 className="w-4 h-4" /> }
                                ].map((stat, i) => (
                                    <div key={i} className="group/stat relative p-8 bg-white border border-slate-100 rounded-[2.5rem] shadow-xl shadow-slate-200/80 hover:border-[#0066FF]/30 transition-all duration-500 hover:-translate-y-2 overflow-hidden">
                                        <div className="absolute -top-[10%] -right-[10%] w-[40%] h-[40%] bg-[#0066FF]/25 rounded-full blur-xl group-hover/stat:bg-[#0066FF]/40 transition-colors" />
                                        
                                        <div className="flex items-center justify-between mb-4">
                                            <div className="p-2 rounded-xl bg-slate-50 text-slate-400 group-hover/stat:text-[#0066FF] group-hover/stat:bg-[#0066FF]/25 transition-colors">
                                                {stat.icon}
                                            </div>
                                            <span className="text-[8px] font-bt-bold text-slate-300 uppercase tracking-widest leading-none bg-slate-50 px-2 py-1 rounded-full">{stat.sub}</span>
                                        </div>
                                        
                                        <div className="flex items-baseline gap-1">
                                            <div className="text-4xl md:text-5xl font-bt-bold text-slate-900 tracking-tighter">
                                                <CountUp end={stat.val} duration={2.5} enableScrollSpy scrollSpyOnce />
                                            </div>
                                            <span className="text-lg font-bt-bold text-[#E31E24]">{stat.unit}</span>
                                        </div>

                                        <div className="mt-2 text-[10px] font-bt-bold text-slate-500 uppercase tracking-widest leading-tight">{stat.label}</div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="relative mt-20 lg:mt-0">
                            <div className="relative rounded-[4rem] overflow-hidden shadow-2xl group/img border-[12px] border-white">
                                <ImageWithFallback
                                    src="/images/a.png"
                                    alt="Manufacturing Facility"
                                    className="w-full h-[500px] object-cover transition-transform duration-1000 group-hover/img:scale-105"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80 group-hover/img:opacity-60 transition-opacity" />

                                <div className="absolute bottom-10 left-10 right-10 p-8 bg-white/30 backdrop-blur-2xl rounded-3xl border border-white/45">
                                    <div className="flex items-center gap-3 mb-6">
                                        <div className="w-1.5 h-1.5 rounded-full bg-[#E31E24] animate-pulse" />
                                        <p className="text-white text-[10px] font-bt-bold uppercase tracking-[0.3em] text-left">Precision Matrix Hub</p>
                                    </div>
                                    <div className="flex flex-wrap gap-2">
                                        {["55L Kneader", "16x42 Mixing Mill", "Vacuum Molding", "5-Axis CNC"].map(tech => (
                                            <span key={tech} className="px-4 py-2 bg-white/20 hover:bg-white/40 text-[9px] font-bt-bold text-white uppercase tracking-tighter rounded-xl border border-white/35 backdrop-blur-md transition-all cursor-crosshair">
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* Floating decorative card */}
                            <div className="absolute -top-12 -right-8 p-6 bg-white rounded-[2rem] shadow-2xl border border-slate-100 hidden md:flex items-center gap-4">
                                <div className="w-10 h-10 rounded-full bg-[#0066FF]/35 flex items-center justify-center">
                                    <ShieldCheck className="w-5 h-5 text-[#0066FF]" />
                                </div>
                                <div>
                                    <div className="text-lg font-bt-bold text-slate-900 leading-none">ISO 9001</div>
                                    <div className="text-[8px] font-bt-bold text-slate-400 uppercase tracking-widest mt-1 text-left">Quality Assured</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.section>




                {/* Expertise Summary - Mission Control Dashboard */}
                <motion.section {...fadeIn} className="mt-48 mb-24 relative">
                    {/* Background glow elements */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[#0066FF]/25 blur-[120px] rounded-full pointer-events-none" />
                    
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 relative z-10">
                        {/* 1. Specialized Process Focus with Pixel Animation */}
                        <motion.div 
                            whileHover={{ y: -5 }}
                            className="lg:col-span-4 rounded-[4rem] overflow-hidden shadow-xl"
                        >
                            <PixelCard variant="pink" colors="#E31E24,#991B1B,#fecdd3" className="w-full h-full p-10 bg-red-50 border border-red-100 rounded-[4rem]">
                                <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                                    <Beaker className="w-32 h-32 text-[#E31E24]" />
                                </div>
                                
                                <h3 className="text-3xl font-bt-headline mb-8 uppercase tracking-tighter leading-tight text-slate-900">
                                    Specialized <br />Process Focus
                                </h3>
                                
                                <div className="space-y-6">
                                    {[
                                        { name: "Staple Fiber & Viscose", icon: <CheckCircle2 className="w-4 h-4 text-[#E31E24]/40" /> },
                                        { name: "Caustic Soda Industries", icon: <CheckCircle2 className="w-4 h-4 text-[#E31E24]/40" /> },
                                        { name: "Fertilizer PAP/DAP Plants", icon: <CheckCircle2 className="w-4 h-4 text-[#E31E24]/40" /> }
                                    ].map(item => (
                                        <div key={item.name} className="flex items-start gap-4 p-4 rounded-3xl bg-white border border-red-100/50 hover:border-[#E31E24]/30 transition-all cursor-default shadow-sm relative z-20">
                                            <div className="mt-1">{item.icon}</div>
                                            <span className="text-sm font-bt-bold uppercase tracking-tighter text-slate-700">{item.name}</span>
                                        </div>
                                    ))}
                                </div>
                                
                                <div className="mt-10 pt-8 border-t border-red-100">
                                    <p className="text-slate-500 text-xs font-mont-regular leading-relaxed italic">
                                        "Mastering corrosive protection (H₂SO₄, Na₂SO₄, ZnSO₄) at extreme temperatures."
                                    </p>
                                </div>
                            </PixelCard>
                        </motion.div>

                        {/* 2. Engineering & Bulk Material Dashboard */}
                        <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-8">
                            <motion.div 
                                whileHover={{ y: -5 }}
                                className="rounded-[4rem] overflow-hidden shadow-xl"
                            >
                                <PixelCard variant="blue" className="w-full h-full p-10 bg-white border border-slate-100 rounded-[4rem]">
                                    <div>
                                        <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center text-[#0066FF] mb-8 group-hover:bg-[#0066FF] group-hover:text-white transition-all duration-500">
                                            <Compass className="w-6 h-6" />
                                        </div>
                                        <h3 className="text-2xl font-bt-headline text-slate-900 mb-4 uppercase tracking-tighter">Bulk Material <span className="text-[#0066FF]">Expertise</span></h3>
                                        <p className="text-slate-500 text-sm font-mont-regular leading-relaxed">
                                            High Alumina Ceramic Lagging for <span className="text-[#0066FF] font-bt-bold">HEAD and TAIL</span> pulleys, ensuring zero belt slippage in wet/muddy conditions.
                                        </p>
                                    </div>
                                    <div className="mt-8 flex items-center gap-2 group-hover:translate-x-2 transition-transform duration-500">
                                        <ArrowUpRight className="w-3 h-3 text-[#0066FF]" />
                                    </div>
                                </PixelCard>
                            </motion.div>

                            <motion.div 
                                whileHover={{ y: -5 }}
                                className="rounded-[4rem] overflow-hidden shadow-xl"
                            >
                                <PixelCard variant="blue" colors="#f1f5f9,#cbd5e1,#E31E24" className="w-full h-full p-10 bg-white border border-slate-100 rounded-[4rem]">
                                    <div>
                                        <div className="w-12 h-12 rounded-2xl bg-red-50 flex items-center justify-center text-[#E31E24] mb-8 group-hover:bg-[#E31E24] group-hover:text-white transition-all duration-500">
                                            <Pickaxe className="w-6 h-6" />
                                        </div>
                                        <h3 className="text-2xl font-bt-headline text-slate-900 mb-4 uppercase tracking-tighter">Mill Liner <span className="text-[#E31E24]">Lifecycle</span></h3>
                                        <p className="text-slate-500 text-sm font-mont-regular leading-relaxed">
                                            Right-design components reduce noise, lower energy costs, and increase grinding efficiency for <span className="text-[#E31E24] font-bt-bold">Iron and Zinc</span> mines.
                                        </p>
                                    </div>
                                    <div className="mt-8 flex items-center gap-2 group-hover:translate-x-2 transition-transform duration-500">
                                        <ArrowUpRight className="w-3 h-3 text-[#E31E24]" />
                                    </div>
                                </PixelCard>
                            </motion.div>

                            {/* 3. Global Stats & Heritage Dashboard */}
                            <motion.div 
                                className="md:col-span-2 overflow-hidden rounded-[3.5rem] shadow-xl"
                            >
                                <PixelCard variant="pink" colors="#fee2e2,#fecaca,#FF1A24" className="w-full h-full p-10 bg-red-50 border border-red-100 rounded-[3.5rem]">
                                    <div className="flex flex-col md:flex-row items-center justify-between gap-10 relative z-10">
                                        <div className="flex flex-col sm:flex-row gap-8 md:gap-16 items-center md:items-start">
                                            <div className="flex flex-col items-center md:items-start text-center md:text-left">
                                                <div className="flex items-center gap-2 text-[#FF1A24] mb-2 opacity-95">
                                                    <Globe className="w-4 h-4" />
                                                    <p className="text-[9px] font-bt-bold uppercase tracking-widest">Global Reach</p>
                                                </div>
                                                <p className="text-4xl md:text-5xl font-bt-headline uppercase tracking-tighter text-slate-900">
                                                    <CountUp end={30} duration={2} enableScrollSpy scrollSpyOnce />+ <span className="text-lg text-slate-400">Countries</span>
                                                </p>
                                            </div>
                                            
                                            <div className="w-px h-16 bg-[#FF1A24]/45 hidden sm:block" />
                                            <div className="h-px w-16 bg-[#FF1A24]/45 sm:hidden" />
                                            
                                            <div className="flex flex-col items-center md:items-start text-center md:text-left">
                                                <div className="flex items-center gap-2 text-[#0066FF] mb-2 opacity-95">
                                                    <Award className="w-4 h-4" />
                                                    <p className="text-[9px] font-bt-bold uppercase tracking-widest">Since</p>
                                                </div>
                                                <p className="text-4xl md:text-5xl font-bt-headline uppercase tracking-tighter text-slate-900">1978</p>
                                            </div>
                                        </div>

                                        <div className="p-6 bg-white/90 backdrop-blur-md rounded-3xl border border-red-100 shadow-sm text-center md:text-left max-w-xs">
                                            <p className="text-xs text-slate-500 font-mont-regular leading-relaxed uppercase tracking-tighter">
                                                Empowering global infrastructure for over <span className="text-[#FF1A24] font-bt-bold">45+ Years</span> with uncompromising quality.
                                            </p>
                                        </div>
                                    </div>
                                </PixelCard>
                            </motion.div>
                        </div>
                    </div>
                </motion.section>

                {/* Final CTA Section - Bespoke Polymer Mesh Aesthetic */}
                <motion.section 
                    {...fadeIn} 
                    className="mt-48 mb-24 relative overflow-hidden rounded-[5rem] py-32 shadow-3xl group"
                    style={{
                        background: 'linear-gradient(215deg, #090e1a 0%, #1e293b 50%, #0f172a 100%)'
                    }}
                >
                    {/* Bespoke Mesh Accents */}
                    <div className="absolute inset-0 overflow-hidden pointer-events-none">
                        <div className="absolute top-[-20%] right-[-10%] w-[60%] h-[80%] rounded-full bg-[#FF1A24]/10 blur-[120px] mix-blend-screen animate-pulse" />
                        <div className="absolute bottom-[-30%] left-[-10%] w-[70%] h-[90%] rounded-full bg-[#0066FF]/10 blur-[150px] mix-blend-screen" />
                        
                        {/* Subtle Grain Texture Overlay */}
                        <div className="absolute inset-0 opacity-[0.03] mix-blend-overlay pointer-events-none" 
                             style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/p6-polyester.png")' }} />
                    </div>

                    <div className="max-w-5xl mx-auto px-4 text-center relative z-10">
                        <motion.h2 
                            initial={{ opacity: 0, y: 20 }} 
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-4xl md:text-7xl font-bt-headline text-white mb-10 tracking-tighter leading-none uppercase"
                        >
                            Innovating Connections, <br /> Building <span className="text-white/60">Excellence</span>
                        </motion.h2>
                        <motion.p 
                            initial={{ opacity: 0, y: 20 }} 
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="text-white/80 text-lg md:text-2xl font-mont-regular mb-0 max-w-3xl mx-auto leading-relaxed"
                        >
                            Unlock peak efficiency and performance with our precision-engineered solutions.
                        </motion.p>
                    </div>
                </motion.section>
            </div>
        </div>
    );
}
