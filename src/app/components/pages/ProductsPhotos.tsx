import { motion, AnimatePresence } from "motion/react";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { useState, useEffect } from "react";
import { useSearchParams } from "react-router"; // Add useSearchParams
import { Car, Pickaxe, Droplets, Plane, Fuel, Sprout, LayoutGrid, Maximize2, Database, Package, Factory } from "lucide-react";
import { Carousel } from "../ui/Carousel";

export function ProductsPhotos() {
    const [searchParams] = useSearchParams();
    const catParam = searchParams.get("cat");
    const [filter, setFilter] = useState("all");

    useEffect(() => {
        if (catParam) {
            setFilter(catParam);
        }
    }, [catParam]);

    const categories = [
        { id: "all", label: "All Products", icon: <LayoutGrid className="w-4 h-4" /> },
        { id: "aerospace", label: "Aerospace & Defence", icon: <Plane className="w-4 h-4" /> },
        { id: "automobile", label: "Automobile & OEM", icon: <Car className="w-4 h-4" /> },
        { id: "mining", label: "Mining", icon: <Pickaxe className="w-4 h-4" /> },
        { id: "water", label: "Water Desalination", icon: <Droplets className="w-4 h-4" /> },
        { id: "oil-gas", label: "Oil & Gas", icon: <Fuel className="w-4 h-4" /> },
        { id: "agri", label: "Agriculture", icon: <Sprout className="w-4 h-4" /> },
        { id: "other", label: "Other Industries", icon: <Factory className="w-4 h-4" /> },
    ];

    const products = [
        { id: 1, category: "aerospace", title: "Varunastra Grid Separator", image: "/images/pa1.png" },
        { id: 2, category: "other", title: "Arul Impact Bars (UHMWPE)", image: "/images/pa2.png" },
        { id: 3, category: "other", title: "Ceramic Pulley Lagging", image: "/images/pa3.png" },
        { id: 4, category: "automobile", title: "TVSM Air Intake Boots", image: "/images/pa4.png" },
        { id: 5, category: "other", title: "Arul Bond CV720 Adhesive", image: "/images/pa5.png" },
        { id: 6, category: "mining", title: "Mill Liners (Shell Plate)", image: "/images/pa6.png" },
        { id: 7, category: "automobile", title: "TVSM OUTLET", image: "/images/pa7.png" },
        { id: 8, category: "automobile", title: "BAND HEAD LAMP", image: "/images/pa8.png" },
        { id: 9, category: "other", title: "CARCLO ROLLERS", image: "/images/pa9.png" },
        { id: 10, category: "automobile", title: "TVSM WHEEL HUB", image: "/images/pa10.png" },
        { id: 11, category: "automobile", title: "TVSM VIBRATION PAD", image: "/images/pa11.png" },
        { id: 12, category: "other", title: "ADITYA BIRLA SEALS", image: "/images/pa12.png" },
        { id: 13, category: "other", title: "PARKER SEALS & ORINGS", image: "/images/pa13.png" },
        { id: 14, category: "automobile", title: "WOLVOIL-AVTEC BELLOW & GASKET", image: "/images/pa14.png" },
        { id: 15, category: "automobile", title: "AFTER MARKET BRAKE ASSEMBLY", image: "/images/pa15.png" },
        { id: 16, category: "automobile", title: "AFTER MARKET SILENT BLOC", image: "/images/pa16.png" },
        { id: 17, category: "automobile", title: "FILTER GASKET", image: "/images/pa17.png" },
        { id: 18, category: "other", title: "FILLING SHOE", image: "/images/pa18.png" },
        { id: 19, category: "mining", title: "WEAR PAD", image: "/images/pa19.png" },
        { id: 20, category: "other", title: "CERAMIC HOSE", image: "/images/pa20.png" },
        { id: 21, category: "other", title: "CERAMIC HOSE", image: "/images/pa21.png" },
        { id: 22, category: "other", title: "GRID SEPARATOR", image: "/images/pa22.png" },
        { id: 23, category: "water", title: "DUAL HARDNESS GASKET FOR DI PIPES", image: "/images/pa23.png" },
        { id: 24, category: "water", title: "VALVE", image: "/images/pa24.png" },
        { id: 25, category: "water", title: "RUBBER O-RINGS", image: "/images/pa25.png" },
        { id: 26, category: "water", title: "RUBBER WEDGE", image: "/images/pa26.png" },
        { id: 27, category: "water", title: "FLANGE RUBBER GASKET", image: "/images/pa27.png" },
    ];

    const filteredProducts = filter === "all" ? products : products.filter(p => p.category === filter);

    return (
        <div className="bg-[#030303] text-white min-h-screen pt-32 pb-24 font-bt-regular overflow-x-hidden relative">
            {/* Background Glows */}
            <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-primary/10 blur-[120px] rounded-full -z-10" />
            <div className="absolute top-1/2 right-1/4 w-[400px] h-[400px] bg-secondary/10 blur-[100px] rounded-full -z-10" />
            
            <div className="max-w-[1400px] mx-auto px-4 md:px-8">
                
                {/* Header Section - Futuristic Style */}
                <div className="mb-20 text-center relative">
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-white/5 backdrop-blur-md text-primary text-[10px] font-bt-bold uppercase tracking-[0.4em] mb-10 border border-primary/20 shadow-[0_0_20px_rgba(0,240,255,0.1)]"
                    >
                        <Package className="w-3 h-3 animate-pulse" />
                        Our Technical Portfolio 2026
                    </motion.div>
                    
                    <motion.h1 
                        initial={{ opacity: 0, filter: 'blur(20px)', y: 20 }}
                        animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="text-5xl md:text-8xl font-bt-headline leading-[0.85] tracking-tighter uppercase text-white mb-6"
                    >
                        Visual <span className="text-primary drop-shadow-[0_0_15px_rgba(0,240,255,0.3)]">Gallery</span>
                    </motion.h1>
                    
                    <p className="text-slate-400 font-mont-regular text-lg max-w-2xl mx-auto leading-relaxed mt-10">
                        High-precision polymer formulations and rubber lining solutions across mission-critical sectors. Engineering the future of industrial protection.
                    </p>
                </div>
                
                {/* Filter Navigation - Futuristic Glass Side Rail style or floating pill */}
                <div className="flex flex-wrap justify-center gap-3 mb-20 bg-white/5 backdrop-blur-md p-4 rounded-3xl border border-white/10 sticky top-32 z-40 shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
                    {categories.map(cat => (
                        <button
                            key={cat.id}
                            onClick={() => setFilter(cat.id)}
                            className={`flex items-center gap-3 px-8 py-4 rounded-2xl text-[10px] font-bt-headline uppercase tracking-tighter transition-all relative overflow-hidden group ${
                                filter === cat.id 
                                ? "bg-primary text-black shadow-[0_0_30px_rgba(0,240,255,0.4)] scale-105" 
                                : "text-slate-400 hover:text-white bg-white/5 border border-transparent hover:border-primary/30"
                            }`}
                        >
                            <span className={`transition-transform duration-300 group-hover:scale-110 ${filter === cat.id ? "text-black" : "text-primary"}`}>
                                {cat.icon}
                            </span>
                            <span className="relative z-10">{cat.label}</span>
                        </button>
                    ))}
                </div>

                {/* Photo Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
                    <AnimatePresence mode="popLayout">
                        {filteredProducts.map((product, idx) => (
                            <motion.div
                                layout
                                key={product.id}
                                initial={{ opacity: 0, scale: 0.9, y: 30 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.8 }}
                                transition={{ duration: 0.5, delay: idx * 0.03 }}
                                className="group flex flex-col bg-white/5 backdrop-blur-lg border border-white/10 rounded-[3rem] overflow-hidden hover:border-primary/50 hover:shadow-[0_0_40px_rgba(0,240,255,0.15)] transition-all duration-500"
                            >
                                <div className="relative aspect-square bg-[#050505] overflow-hidden p-8 flex items-center justify-center">
                                    <ImageWithFallback
                                        src={product.image}
                                        alt={product.title}
                                        className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-1000 grayscale-[0.8] group-hover:grayscale-0"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-[#030303] via-transparent to-transparent opacity-60" />
                                    
                                    <div className="absolute top-8 right-8 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-x-4 group-hover:translate-x-0">
                                        <button className="w-12 h-12 rounded-2xl bg-primary/20 backdrop-blur-md border border-primary/30 flex items-center justify-center text-primary shadow-lg hover:bg-primary hover:text-black transition-all">
                                            <Maximize2 className="w-5 h-5" />
                                        </button>
                                    </div>
                                    
                                    <div className="absolute bottom-8 left-8 flex flex-wrap gap-2 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0">
                                        <span className="text-[8px] font-bt-bold uppercase bg-white/10 backdrop-blur-md text-white px-3 py-1 rounded-full border border-white/20">
                                            Precision Engineered
                                        </span>
                                    </div>
                                </div>
                                <div className="p-10 space-y-3 text-left relative overflow-hidden">
                                    <div className="absolute top-0 left-0 w-2 h-full bg-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                                    <span className="text-[10px] font-bt-bold uppercase tracking-[0.3em] text-primary block">{product.category}</span>
                                    <h3 className="text-2xl font-bt-headline uppercase tracking-tighter text-white leading-tight group-hover:text-primary transition-colors">{product.title}</h3>
                                    
                                    {/* Link indicator */}
                                    <div className="flex items-center gap-2 text-slate-500 group-hover:text-white transition-colors mt-4">
                                        <span className="text-[10px] font-bt-bold uppercase tracking-widest">Technical Data</span>
                                        <div className="h-0.5 w-0 bg-primary group-hover:w-8 transition-all duration-500" />
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>

                <div className="mt-40 pt-20 border-t border-white/10 relative overflow-hidden">
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-secondary to-transparent" />
                    <p className="text-[11px] text-slate-500 font-mont-bold uppercase tracking-[1em] opacity-80 text-center animate-pulse">
                        Arul Polymers · Leading Technical Polymers · 2026
                    </p>
                </div>
            </div>
        </div>
    );
}

