import { motion } from "motion/react";
import { Users, Globe, Handshake, ShieldCheck, ChevronRight, Factory, Cpu, Rocket, Zap, Globe2 } from "lucide-react";
import { Link } from "react-router";
import { InfiniteSlider } from "../ui/infinite-slider";
import { AnimatedTabs } from "../ui/animated-tabs";
import { GlowCard } from "../ui/glow-card";
import { SpotlightCard } from "../ui/spotlight-card";
import BlurText from "../ui/BlurText";
export function Clients() {
    const fadeIn = {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: { duration: 0.8 }
    };

    const partners = Array.from({ length: 31 }, (_, i) => `/images/p${i + 1}.png`)
        .filter((_, i) => i + 1 !== 6 && i + 1 !== 19);
    const makeClientTab = (id: string, label: string, icon: React.ReactNode, accentColor: string, clients: {name: string, image: string}[]) => {
        // Duplicate items if there are too few to make the infinite slider continuous
        const sliderItems = clients.length < 6 ? [...clients, ...clients, ...clients, ...clients] : [...clients, ...clients];

        return {
            id,
            label,
            content: (
                <div className="p-6 md:p-10 h-full flex flex-col justify-center">
                    <div className="flex items-center gap-4 mb-10">
                        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${accentColor} bg-opacity-20 backdrop-blur-xl border border-white/20 text-white shadow-xl`}>
                            {icon}
                        </div>
                        <h3 className="text-2xl font-bt-headline text-white uppercase tracking-tight leading-none">{label}</h3>
                    </div>
                    
                    <div className="w-full relative">
                        <InfiniteSlider gap={30} duration={clients.length * 6} className="py-6">
                            {sliderItems.map((client, idx) => (
                                <motion.div
                                    key={client.name + idx}
                                    whileHover={{ scale: 1.05, y: -5 }}
                                    className="group relative w-40 h-24 md:w-56 md:h-32 bg-white rounded-2xl flex flex-col items-center justify-center shadow-[0_15px_35px_rgba(0,0,0,0.15)] overflow-hidden cursor-pointer transition-all duration-300 hover:shadow-[0_20px_40px_rgba(0,0,0,0.25)] shrink-0 border border-white/50"
                                >
                                    <img 
                                        src={client.image} 
                                        alt={client.name} 
                                        className="w-[80%] h-[70%] object-contain opacity-80 group-hover:opacity-100 transition-all duration-500 transform group-hover:scale-110" 
                                    />
                                    {/* Hover overlay */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-end justify-center pb-4">
                                        <span className="text-[11px] font-bt-bold text-white uppercase tracking-widest translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                            {client.name}
                                        </span>
                                    </div>
                                </motion.div>
                            ))}
                        </InfiniteSlider>
                    </div>
                </div>
            )
        };
    };

    const tabs = [
        makeClientTab(
            "auto", "Automobile",
            <Cpu className="w-6 h-6" />,
            "bg-[#0066FF]",
            [
                { name: "TVS Motors", image: "/images/p1.png" },
                { name: "Pricol", image: "/images/p2.png" },
                { name: "Rajsriya", image: "/images/p3.png" },
                { name: "Rucha", image: "/images/p4.png" },
                { name: "Wipro", image: "/images/p10.png" },
                { name: "Parker", image: "/images/p7.png" },
                { name: "Sandar", image: "/images/p11.png" },
                { name: "Kaynees", image: "/images/p12.png" }
            ]
        ),
        makeClientTab(
            "defense", "Defense",
            <ShieldCheck className="w-6 h-6" />,
            "bg-[#E31E24]",
            [
                { name: "HAL", image: "/images/p9.png" },
                { name: "BEL", image: "/images/p13.png" },
                { name: "BEML", image: "/images/p5.png" }
            ]
        ),
        makeClientTab(
            "mining", "Mining",
            <Factory className="w-6 h-6" />,
            "bg-[#0066FF]",
            [
                { name: "JSW", image: "/images/p14.png" },
                { name: "JSPL", image: "/images/p15.png" },
                { name: "JSL", image: "/images/p16.png" },
                { name: "NMDC", image: "/images/p17.png" },
                { name: "Ramco Cements", image: "/images/p18.png" },
                { name: "L & T", image: "/images/p20.png" },
                { name: "Ultra Tech", image: "/images/p21.png" },
                { name: "JBM", image: "/images/p22.png" },
                { name: "Elkayem", image: "/images/p23.png" },
                { name: "MAC", image: "/images/p24.png" },
                { name: "D&S", image: "/images/p25.png" },
                { name: "BDL", image: "/images/p26.png" },
                { name: "Synergy", image: "/images/p27.png" },
                { name: "GUMI", image: "/images/p28.png" },
                { name: "Aditya Birla", image: "/images/p29.png" },
                { name: "DISA", image: "/images/p30.png" },
                { name: "AMC", image: "/images/p31.png" }
            ]
        )
    ];

    return (
        <div className="bg-white min-h-screen pt-16 md:pt-20 pb-24 font-bt-regular overflow-x-hidden">
            <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">

                {/* Header */}
                <motion.div {...fadeIn} className="max-w-4xl mx-auto text-center mb-16">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-100/80 border border-red-100 text-[#E31E24] text-[9px] font-bt-bold uppercase tracking-[0.4em] mb-6 shadow-xl">
                        <Handshake className="w-3 h-3" /> Global Network
                    </div>
                    <div className="flex flex-col items-center">
                        <motion.h1 
                            initial={{ opacity: 0, filter: 'blur(20px)', y: 20 }}
                            whileInView={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, ease: "easeOut" }}
                            className="text-4xl md:text-6xl font-bt-headline mb-8 leading-[1.1] tracking-tight uppercase bg-gradient-to-r from-[#FF1A24] to-[#0066FF] bg-clip-text text-transparent px-2 py-2 inline-block"
                        >
                            Prestigious Partnerships
                        </motion.h1>
                    </div>
                    <p className="text-sm md:text-base text-slate-500 font-mont-regular leading-relaxed max-w-2xl mx-auto border-l-2 border-slate-200/80 pl-8 text-left">
                        Trusted by industry-defining Global OEMs, Tier-1 suppliers, and government defense organizations driving global industrial performance since 1978.
                    </p>
                </motion.div>

                {/* Moving Logo Carousel */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="mb-32 relative"
                >
                    <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-white to-transparent z-10" />
                    <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-white to-transparent z-10" />
                    <InfiniteSlider gap={100} duration={50} reverse={true} className="py-12">
                        {partners.map((logo, i) => (
                            <motion.div
                                key={i}
                                whileHover={{ scale: 1.05, y: -5 }}
                                className="flex h-32 w-56 items-center justify-center rounded-[2.5rem] bg-white p-8 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.06)] border border-slate-50 transition-all duration-300 hover:shadow-xl"
                            >
                                <img src={logo} alt={`Partner Logo`} className="h-full w-full object-contain transition-all duration-500" />
                            </motion.div>
                        ))}
                    </InfiniteSlider>
                </motion.div>

                {/* Client Categories — Animated Tabs */}
                <motion.div {...fadeIn} className="mb-40">
                    <div className="mb-10 flex items-end gap-6">
                        <h2 className="text-3xl md:text-6xl font-bt-headline text-black uppercase tracking-tight leading-none">
                            Client <span className="text-[#E31E24]">Sectors</span>
                        </h2>
                        <div className="h-px flex-1 bg-slate-200/80 mb-2" />
                    </div>
                    <AnimatedTabs tabs={tabs} defaultTab="auto" className="w-full max-w-none" />
                </motion.div>

                {/* Global Presence Stats — SpotlightCards */}
                <motion.div {...fadeIn} className="mb-32">
                    <div className="mb-10 flex items-end gap-6">
                        <h2 className="text-3xl md:text-6xl font-bt-headline text-black uppercase tracking-tight leading-none">
                            By the <span className="text-[#0066FF]">Numbers</span>
                        </h2>
                        <div className="h-px flex-1 bg-slate-200/80 mb-2" />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            { icon: <Globe className="w-10 h-10 text-[#0066FF]" />, val: "30+", label: "Countries Served", sub: "Global Reach", glow: "blue" as const },
                            { icon: <Users className="w-10 h-10 text-[#E31E24]" />, val: "600+", label: "Expert Professionals", sub: "Dedicated Force", glow: "red" as const },
                            { icon: <ShieldCheck className="w-10 h-10 text-[#0066FF]" />, val: "45+", label: "Years of Trust", sub: "Legacy of Success", glow: "blue" as const },
                        ].map((stat, i) => (
                            <SpotlightCard key={i} glowColor={stat.glow} customSize className="p-12 text-center group h-auto bg-white border border-slate-100 flex flex-col items-center">
                                <motion.div whileHover={{ y: -4 }} className="flex flex-col items-center relative z-20">
                                    <div className="w-20 h-20 rounded-2xl bg-slate-100 flex items-center justify-center mx-auto mb-8 transition-transform duration-300 group-hover:scale-110 shadow-xl">
                                        {stat.icon}
                                    </div>
                                    <div className="text-6xl font-bt-headline text-black mb-2 uppercase tracking-tighter leading-none">{stat.val}</div>
                                    <div className="text-[11px] font-bt-bold uppercase tracking-[0.4em] text-[#E31E24] mb-2">{stat.label}</div>
                                    <div className="text-[9px] font-mont-regular text-slate-400 uppercase tracking-[0.2em]">{stat.sub}</div>
                                </motion.div>
                            </SpotlightCard>
                        ))}
                    </div>
                </motion.div>

                {/* Closing Banner — Upgraded White Version with Spotlight */}
                <motion.div {...fadeIn} className="mt-40 mb-20">
                    <SpotlightCard glowColor="blue" customSize className="relative p-12 md:p-24 rounded-[4rem] bg-white border border-slate-100 overflow-hidden group w-full h-auto shadow-[0_50px_100px_-20px_rgba(0,0,0,0.08)]">
                        {/* Subtle Background Pattern */}
                        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, black 1px, transparent 0)', backgroundSize: '40px 40px' }} />
                        
                        {/* Interactive Accent Glows */}
                        <div className="absolute top-0 right-0 w-1/2 h-full bg-[#0066FF]/25 blur-[120px] rounded-full pointer-events-none group-hover:bg-[#0066FF]/40 transition-all duration-1000" />
                        <div className="absolute bottom-0 left-0 w-1/3 h-full bg-[#E31E24]/25 blur-[100px] rounded-full pointer-events-none group-hover:bg-[#E31E24]/40 transition-all duration-1000" />

                        <div className="relative z-10 text-center space-y-12">
                            <div className="relative inline-block">
                                <h2 className="text-3xl md:text-5xl font-bt-headline text-black uppercase tracking-tighter leading-none relative z-10">
                                    Become our <span className="relative inline-block text-[#E31E24] font-mont-extrabold-italic">
                                        Partner in Excellence
                                        <span className="absolute bottom-0 left-0 w-full h-3 bg-[#E31E24]/10 -z-10 rounded-sm" />
                                    </span>
                                </h2>
                                {/* Floating Accent Shadow */}
                                <div className="absolute -top-10 -right-10 w-20 h-20 bg-[#E31E24]/25 blur-2xl rounded-full" />
                            </div>
                            
                            <p className="text-black font-mont-regular text-lg md:text-3xl max-w-4xl mx-auto leading-relaxed border-t border-slate-200/80 pt-12">
                                Join the elite network of organizations leveraging Arul Polymers' <span className="text-[#0066FF] font-bold">technical mastery</span> to drive global industrial performance.
                            </p>
                            
                            <div className="flex justify-center items-center gap-12 opacity-95">
                                <Handshake className="w-8 h-8 text-[#E31E24]" />
                                <div className="h-px w-20 bg-slate-200" />
                                <ShieldCheck className="w-8 h-8 text-[#0066FF]" />
                            </div>
                        </div>
                    </SpotlightCard>
                </motion.div>
            </div>
        </div>
    );
}
