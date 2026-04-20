import { motion, AnimatePresence } from "motion/react";
import { ShieldCheck, Award, CheckCircle2, FlaskConical, Gauge, Droplets, X, FileText, BadgeCheck, Microscope, Landmark, Users, Globe, History, Zap, Cpu, Settings, Search, TestTube, Binary, Beaker, TrendingUp, Layers, Factory, ArrowUpRight, HeartHandshake, Briefcase } from "lucide-react";
import { useState } from "react";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { InteractiveGlobe } from "../ui/interactive-globe";

export function Quality() {
    const [selectedCert, setSelectedCert] = useState<string | string[] | undefined>(undefined);

    const fadeIn = {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: { duration: 0.8 }
    };

    const certifications = [
        { id: "iso9001", label: "ISO 9001:2015", desc: "GLOBAL QUALITY MANAGEMENT", image: "/images/c8.png", icon: <ShieldCheck className="w-8 h-8"/> },
        { id: "iatf", label: "IATF 16949:2016", desc: "AUTOMOTIVE QUALITY MANAGEMENT", image: "/images/c9.png", icon: <ShieldCheck className="w-8 h-8"/> },
        { id: "iso9001-u2", label: "U2-ISO 9001:2015", desc: "GLOBAL QUALITY MANAGEMENT", image: "/images/c1.png", icon: <ShieldCheck className="w-8 h-8"/> },
        { id: "iatf-u2", label: "U2-IATF 16949:2016", desc: "AUTOMOTIVE QUALITY MANAGEMENT", image: "/images/c11.png", icon: <ShieldCheck className="w-8 h-8"/> },
        { id: "bis", label: "BIS LICENSE", desc: "IS 5382:2018 RUBBER SEALS", image: ["/images/c6.png", "/images/c7.png"], icon: <Award className="w-8 h-8"/> },
        { id: "iso4633", label: "ISO 4633:2023", desc: "RUBBER SEALS FOR WATER PIPELINES", image: "/images/c4.png", icon: <CheckCircle2 className="w-8 h-8"/> },
        { id: "en681", label: "BS EN 681-1:1996", desc: "VULCANIZED RUBBER FOR JOINT SEALS", image: "/images/c3.png", icon: <Landmark className="w-8 h-8"/> },
        { 
            id: "wras-epdm", 
            label: "WRAS EPDM", 
            desc: "APPROVAL NO: 2302547 | HARDNESS: 40-80° SHORE A | TEMP: UP TO 65°C", 
            icon: <BadgeCheck className="w-8 h-8"/> 
        },
        { 
            id: "wras-ebonite", 
            label: "WRAS 61813 E80", 
            desc: "APPROVAL NO: 240155009 | HARDNESS: 80° SHORE A | TEMP: UP TO 60°C", 
            icon: <BadgeCheck className="w-8 h-8"/> 
        },
    ];

    return (
        <div className="bg-[#fdfcfb] text-[#4a4a4a] min-h-screen pt-32 pb-24 font-bt-regular overflow-x-hidden selection:bg-green-100 selection:text-green-600">
            <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
                
                {/* Hero Section */}
                <motion.div {...fadeIn} className="max-w-6xl mx-auto text-center mb-24">

                    <motion.h1 
                        initial={{ opacity: 0, filter: 'blur(20px)', y: 20 }}
                        whileInView={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        className="text-3xl md:text-5xl font-bt-headline mb-8 leading-[1.1] tracking-tighter uppercase bg-gradient-to-r from-green-300 to-blue-300 bg-clip-text text-transparent px-2 py-2 inline-block"
                    >
                        Innovating Connections, <br className="hidden md:block" /> Building Excellence
                    </motion.h1>
                    <p className="text-sm md:text-lg text-slate-400 font-mont-regular leading-relaxed max-w-2xl mx-auto border-l-2 border-orange-100 pl-8 text-left">
                        Our commitment to zero-defect manufacturing is backed by rigorous international standard certifications and a state-of-the-art validation laboratory. Every component is verified for extreme mission-critical performance.
                    </p>
                </motion.div>

                {/* Certifications - Pinterest Grid Layout */}
                <div id="certifications" className="mb-24 mt-24">
                    <div className="flex items-center justify-between mb-16 px-4">
                        <h2 className="text-3xl md:text-6xl font-bt-headline text-[#4a4a4a] uppercase tracking-tight leading-none">Validated <br /><span className="text-orange-200">Excellence</span></h2>
                        <div className="text-right">
                            <div className="h-px w-24 bg-orange-100 ml-auto" />
                        </div>
                    </div>
                    <div className="flex flex-wrap justify-center gap-6">
                        {certifications.map((c, i) => (
                            <motion.div 
                                key={c.id} 
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{ delay: i * 0.1 }}
                                whileHover={{ y: -10 }}
                                className={`w-full md:w-[calc(50%-1.5rem)] lg:w-[calc(33.333%-1.5rem)] p-8 rounded-[3rem] bg-white border border-white shadow-[0_20px_50px_rgba(0,0,0,0.02)] transition-all group/cert flex flex-col items-center text-center ${c.image ? "hover:shadow-2xl cursor-pointer" : ""}`}
                                onClick={() => c.image && setSelectedCert(c.image)}
                            >
                                <div className="text-blue-300 mb-8 group-hover/cert:scale-110 group-hover/cert:rotate-12 transition-all">{c.icon}</div>
                                <div className="text-lg font-bt-bold text-[#4a4a4a] uppercase mb-3 tracking-tight leading-tight">{c.label}</div>
                                <div className={`text-xs text-slate-400 uppercase tracking-widest leading-relaxed whitespace-pre-line ${c.image ? "mb-6" : "mt-auto pt-6"}`}>{c.desc.split(" | ").join("\n")}</div>
                                {c.image && (
                                    <div className="text-[10px] font-bt-bold text-orange-200 uppercase tracking-widest mt-auto group-hover/cert:tracking-[0.4em] transition-all">View Certificate Details</div>
                                )}
                            </motion.div>
                        ))}
                    </div>
                </div>

            </div>

            {/* Premium Cert Modal */}
            <AnimatePresence>
                {selectedCert && (
                    <motion.div 
                        initial={{ opacity: 0 }} 
                        animate={{ opacity: 1 }} 
                        exit={{ opacity: 0 }} 
                        className="fixed inset-0 z-[1000] bg-white/80 backdrop-blur-md border border-white flex items-center justify-center p-4 md:p-8" 
                        onClick={() => setSelectedCert(undefined)}
                    >
                        <motion.div 
                            initial={{ scale: 0.95, y: 20 }} 
                            animate={{ scale: 1, y: 0 }} 
                            exit={{ scale: 0.95, opacity: 0 }}
                            className="relative w-full max-w-6xl h-full max-h-[90vh] bg-white rounded-[4rem] overflow-hidden shadow-2xl border border-white p-6 md:p-10" 
                            onClick={e => e.stopPropagation()}
                        >
                            <div className="w-full h-full flex flex-col md:flex-row gap-6 md:gap-10 items-center justify-center">
                                {Array.isArray(selectedCert) ? (
                                    selectedCert.map((src, idx) => (
                                        <div key={idx} className="flex-1 w-full h-full relative">
                                            <ImageWithFallback src={src} alt={`Certificate Detail ${idx + 1}`} className="w-full h-full object-contain" />
                                        </div>
                                    ))
                                ) : (
                                    <div className="w-full h-full relative">
                                        <ImageWithFallback src={selectedCert!} alt="Certificate Detail" className="w-full h-full object-contain" />
                                    </div>
                                )}
                            </div>
                            <button 
                                onClick={() => setSelectedCert(undefined)} 
                                className="absolute top-8 right-8 w-14 h-14 rounded-full bg-white border border-slate-50 flex items-center justify-center text-slate-400 hover:bg-orange-50 hover:text-orange-400 transition-all shadow-sm group"
                            >
                                <X className="w-6 h-6 group-hover:rotate-90 transition-transform" />
                            </button>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

