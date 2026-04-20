import { motion, AnimatePresence } from "motion/react";
import { Microscope, FlaskConical, Gauge, Activity, Target, Zap, Waves, Settings, Award, Layers, Sparkles, Database, ChevronRight, CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { StackedCardsInteraction } from "../ui/stacked-cards-interaction";
import CardStack from "../ui/card-stack";
import { ImageWithFallback } from "../figma/ImageWithFallback";

export function RD() {
    const [activeTab, setActiveTab] = useState("WHAT WE DO?");

    const fadeIn = {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: { duration: 0.8 }
    };

    const sections = [
        {
            id: "WHAT WE DO?",
            icon: <Target className="w-5 h-5" />,
            title: "What We Do?",
            content: (
                <div className="space-y-10">
                    <p className="text-xl leading-relaxed text-slate-500 font-mont-regular border-l-4 border-orange-200 pl-8 py-2">
                        Research & Development is at the heart of all our endeavours. Our growth depends on it.
                    </p>
                    <div className="grid md:grid-cols-2 gap-10 mt-12">
                        <div className="space-y-6">
                            <p className="text-xs text-slate-400 font-bt-bold uppercase tracking-[0.2em] mb-4">
                                Critical Components Developed:
                            </p>
                            <ul className="grid grid-cols-1 gap-3">
                                {["Bonded Valve", "Electrical resistance components (8 TὨ)", "Shock Mount", "Grid separator (VARNASTURA)"].map((item, idx) => {
                                    const tints = ["bg-orange-50/50", "bg-blue-50/50", "bg-green-50/50", "bg-purple-50/50"];
                                    const icons = ["text-orange-400", "text-blue-400", "text-green-400", "text-purple-400"];
                                    return (
                                        <li key={item} className={`flex items-center gap-4 p-4 ${tints[idx % tints.length]} border border-white/50 rounded-[1.5rem] text-[11px] font-BT-bold text-slate-600 shadow-sm hover:scale-[1.02] transition-transform`}>
                                            <CheckCircle2 className={`w-4 h-4 ${icons[idx % icons.length]}`} /> {item}
                                        </li>
                                    );
                                })}
                            </ul>
                        </div>
                        <div className="p-10 bg-[#fff9f0] border border-orange-50/50 rounded-[3.5rem] relative overflow-hidden flex flex-col justify-center">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-orange-100 blur-[40px] -mr-16 -mt-16 opacity-50" />
                            <h4 className="text-[10px] font-bt-bold mb-6 uppercase tracking-[0.3em] text-orange-400">Critical Polymers</h4>
                            <div className="flex flex-wrap gap-3">
                                {["FKM", "AEM", "ACM", "CSM", "Silicone", "Viton"].map(p => (
                                    <span key={p} className="px-5 py-2 rounded-xl bg-white text-[10px] font-BT-headline text-slate-500 tracking-wider shadow-sm uppercase">
                                        {p}
                                    </span>
                                ))}
                            </div>
                            <p className="mt-8 text-xs text-slate-400 font-mont-regular leading-relaxed italic">
                                High-performance elastomers engineered for extreme environments with a focus on durability and precision.
                            </p>
                        </div>
                    </div>
                </div>
            )
        },
        {
            id: "FACILITY",
            icon: <Settings className="w-5 h-5" />,
            title: "Facility",
            content: (
                <div className="space-y-24">
                    <div className="flex flex-col md:flex-row gap-16 items-center">
                        <div className="flex-1 space-y-8">
                            <div className="inline-block px-4 py-1.5 rounded-full bg-blue-50 text-blue-400 text-[10px] font-bt-bold uppercase tracking-widest border border-blue-100">Excellence</div>
                            <h3 className="text-4xl font-BT-headline text-slate-800 tracking-tighter uppercase">Equipped to excel</h3>
                            <p className="text-lg text-slate-400 leading-relaxed font-mont-regular">
                                Our facilities are world class and we have invested in the finest technologies and process systems to ensure that every product that rolls out of our factory meet the highest quality standards. Constant upgrading of facilities, strong R&D and testing parameters all add up to position us on the cutting edge.
                            </p>
                        </div>
                        <div className="flex-1 w-full relative aspect-[4/3] rounded-[3.5rem] overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.05)] border-8 border-white p-2 bg-white">
                            <ImageWithFallback
                                src="/images/f1.png"
                                alt="Advanced Testing Facility"
                                className="w-full h-full object-cover rounded-[2.5rem]"
                            />
                        </div>
                    </div>

                    <div className="flex flex-col md:flex-row-reverse gap-16 items-center">
                        <div className="flex-1 space-y-8">
                            <div className="inline-block px-4 py-1.5 rounded-full bg-green-50 text-green-400 text-[10px] font-bt-bold uppercase tracking-widest border border-green-100">Vision</div>
                            <h3 className="text-4xl font-BT-headline text-slate-800 tracking-tighter uppercase">Innovation is the key</h3>
                            <p className="text-lg text-slate-400 leading-relaxed font-mont-regular">
                                As a company that responds to customer requirements with customized solutions, innovation rides high with us. This challenge is what drives us and going by our track record no challenge is challenge enough for us.
                            </p>
                            <div className="pt-6 flex flex-wrap gap-4">
                                <div className="px-6 py-3 rounded-2xl bg-[#f0f9ff] border border-blue-100/50 text-[10px] font-bt-bold uppercase tracking-widest text-blue-400 shadow-sm">Customized Solutions</div>
                                <div className="px-6 py-3 rounded-2xl bg-[#fff5f5] border border-red-100/50 text-[10px] font-bt-bold uppercase tracking-widest text-[#FF7A7A] shadow-sm">Global Track Record</div>
                            </div>
                        </div>
                        <div className="flex-1 w-full relative aspect-[4/3] rounded-[3.5rem] overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.05)] border-8 border-white p-2 bg-white">
                            <ImageWithFallback
                                src="/images/f2.png"
                                alt="Innovation & R&D"
                                className="w-full h-full object-cover rounded-[2.5rem]"
                            />
                        </div>
                    </div>
                </div>
            )
        },
        {
            id: "STANDARDS",
            icon: <Award className="w-5 h-5" />,
            title: "Standards",
            content: (
                <div className="space-y-16">
                    <div className="max-w-xl space-y-6">
                        <div className="inline-block px-4 py-1.5 rounded-full bg-purple-50 text-purple-400 text-[10px] font-bt-bold uppercase tracking-widest border border-purple-100">Compliance</div>
                        <h3 className="text-3xl font-BT-headline text-slate-800 tracking-tighter uppercase">International Quality Standards</h3>
                        <p className="text-lg text-slate-400 leading-relaxed font-mont-regular">
                            The fact that we cater to a wide global clientele entitles that our quality standards are on par with the best. Our testing parameters are spot on and meet the most stringent standards.
                        </p>
                    </div>

                    <div className="relative w-full max-w-4xl mx-auto rounded-[3.5rem] overflow-hidden border-8 border-white shadow-[0_20px_60px_rgba(0,0,0,0.03)] bg-white p-6">
                        <ImageWithFallback
                            src="/images/s.png"
                            alt="International Standards Chart"
                            className="w-full h-auto rounded-[2rem]"
                        />
                    </div>
                </div>
            )
        },
        {
            id: "OUR RANGE OF RUBBERS",
            icon: <Database className="w-5 h-5" />,
            title: "Our Range of Rubbers",
            content: (
                <div className="space-y-16">
                    <div className="max-w-2xl space-y-6">
                        <div className="inline-block px-4 py-1.5 rounded-full bg-orange-50 text-orange-400 text-[10px] font-bt-bold uppercase tracking-widest border border-orange-100">Portfolio</div>
                        <p className="text-lg text-slate-400 leading-relaxed font-mont-regular">
                            We have developed various compounds for the hardness ranging from 35 – 100 shore A & 35 to 90 shore D, using a wide range of polymers such as NR, SBR, Nitrile, NBR + PVC, Silicone, Viton, EPDM, Hypalon.
                        </p>
                    </div>
                    <div className="relative w-full max-w-4xl mx-auto rounded-[3.5rem] overflow-hidden border-8 border-white shadow-[0_20px_60px_rgba(0,0,0,0.03)] bg-white p-6">
                        <ImageWithFallback
                            src="/images/r.png"
                            alt="Range of Rubbers"
                            className="w-full h-auto rounded-[2rem]"
                        />
                    </div>
                </div>
            )
        },
        {
            id: "TESTING EQUIPMENTS",
            icon: <FlaskConical className="w-5 h-5" />,
            title: "Testing Equipments",
            content: (
                <div className="space-y-16">
                    <div className="max-w-2xl space-y-6">
                        <div className="inline-block px-4 py-1.5 rounded-full bg-blue-50 text-blue-400 text-[10px] font-bt-bold uppercase tracking-widest border border-blue-100">Validation</div>
                        <p className="text-lg text-slate-400 leading-relaxed font-mont-regular">
                            Our Research and Development includes state of art testing equipment and testing machines that are regularly maintained and calibrated. Various testing procedures are carried out from raw material stage to the final products.
                        </p>
                    </div>
                    <div className="max-w-3xl mx-auto pt-40 pb-20 bg-white/40 rounded-[4rem] border border-white p-12 shadow-sm relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-blue-50/20 to-transparent" />
                        <CardStack 
                            items={[
                                { id: 1, src: "/images/t1.png", alt: "Testing 1", title: "Mooney Viscometer", description: "Precision viscosity and scorch characteristics measurement." },
                                { id: 2, src: "/images/t2.png", alt: "Testing 2", title: "Moving Die Rheometer", description: "Advanced cure properties analysis for compounds." },
                                { id: 3, src: "/images/t3.png", alt: "Testing 3", title: "Tensile Tester", description: "Dynamic physical property evaluation of elastomers." },
                                { id: 4, src: "/images/t4.png", alt: "Testing 4", title: "Compression Set", description: "Long-term deformation resistance testing." },
                                { id: 5, src: "/images/t5.png", alt: "Testing 5", title: "Abrasion Tester", description: "NBS Abrasion resistance verification for mining products." },
                                { id: 6, src: "/images/t6.png", alt: "Testing 6", title: "Specific Gravity", description: "Density verification for high-precision compounds." },
                                { id: 7, src: "/images/t7.png", alt: "Testing 7", title: "Hardness Tester", description: "Shore A & Shore D measurement specialists." },
                                { id: 8, src: "/images/t8.png", alt: "Testing 8", title: "Aging Oven", description: "Simulated environmental life-cycle testing." },
                                { id: 10, src: "/images/t10.png", alt: "Testing 10", title: "Calibrated Lab Mix", description: "Uniform sample preparation for R&D trials." },
                            ]}
                        />
                    </div>
                </div>
            )
        },
        {
            id: "EXPERIENCE",
            icon: <Activity className="w-5 h-5" />,
            title: "Experience",
            content: (
                <div className="space-y-16">
                    <div className="grid md:grid-cols-2 gap-16">
                        <div className="space-y-8 p-10 bg-blue-50/40 rounded-[3rem] border border-blue-100 shadow-sm relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-6 opacity-10">
                                <History className="w-16 h-16 text-blue-500" />
                            </div>
                            <h4 className="text-2xl font-BT-headline text-blue-400 uppercase tracking-tighter">Expertise since 1978</h4>
                            <p className="text-lg text-slate-500 leading-relaxed font-mont-regular">
                                Since 1978, rubber has been our mainstay. We have perfected the art of compounding—an intricate process using varied ingredient ratios.
                            </p>
                            <div className="p-8 rounded-[2rem] bg-white border border-blue-50 shadow-sm">
                                <p className="text-sm italic font-medium text-slate-400 leading-relaxed">"Consistently ensuring quality through decades of field expertise and mindful material science."</p>
                            </div>
                        </div>
                        <div className="space-y-8 p-10 bg-orange-50/40 rounded-[3rem] border border-orange-100 shadow-sm relative overflow-hidden">
                             <div className="absolute top-0 right-0 p-6 opacity-10">
                                <Sparkles className="w-16 h-16 text-orange-500" />
                            </div>
                            <h4 className="text-2xl font-BT-headline text-orange-400 uppercase tracking-tighter">Thinking Out of the Box</h4>
                            <p className="text-lg text-slate-500 leading-relaxed font-mont-regular">
                                Constant innovation distinguishes our pursuit. Every step optimize quality and speeds up production parameters.
                            </p>
                            <div className="flex gap-4">
                                <div className="p-8 rounded-[2rem] bg-white border border-orange-50 flex-1 text-center group hover:bg-blue-400 transition-all duration-300 shadow-sm">
                                    <div className="text-4xl font-BT-headline text-blue-400 group-hover:text-white mb-1 transition-colors uppercase">1978</div>
                                    <div className="text-[10px] font-bt-bold text-slate-300 group-hover:text-white/80 transition-all uppercase tracking-widest">Est.</div>
                                </div>
                                <div className="p-8 rounded-[2rem] bg-white border border-orange-50 flex-1 text-center group hover:bg-orange-400 transition-all duration-300 shadow-sm">
                                    <div className="text-4xl font-BT-headline text-orange-400 group-hover:text-white mb-1 transition-colors uppercase">20+</div>
                                    <div className="text-[10px] font-bt-bold text-slate-300 group-hover:text-white/80 transition-all uppercase tracking-widest">Experts</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )
        },
        {
            id: "LAB",
            icon: <FlaskConical className="w-5 h-5" />,
            title: "Lab",
            content: (
                <div className="space-y-16">
                    <div className="max-w-2xl space-y-6">
                        <div className="inline-block px-4 py-1.5 rounded-full bg-purple-50 text-purple-400 text-[10px] font-bt-bold uppercase tracking-widest border border-purple-100">Laboratory</div>
                        <p className="text-lg text-slate-400 leading-relaxed font-mont-regular">
                            Our advanced laboratory is equipped with state-of-the-art instruments to ensure the highest quality of our polymer compounds and products.
                        </p>
                    </div>
                    <div className="grid md:grid-cols-2 gap-10">
                        <div className="relative aspect-video rounded-[3.5rem] overflow-hidden border-8 border-white shadow-[0_20px_60px_rgba(0,0,0,0.05)] bg-white p-2">
                            <ImageWithFallback
                                src="/images/lab1.png"
                                alt="Laboratory View 1"
                                className="w-full h-full object-cover rounded-[2.5rem]"
                            />
                        </div>
                        <div className="relative aspect-video rounded-[3.5rem] overflow-hidden border-8 border-white shadow-[0_20px_60px_rgba(0,0,0,0.05)] bg-white p-2">
                            <ImageWithFallback
                                src="/images/lab2.png"
                                alt="Laboratory View 2"
                                className="w-full h-full object-cover rounded-[2.5rem]"
                            />
                        </div>
                    </div>
                </div>
            )
        }
    ];

    return (
        <div className="bg-[#fcfaf8] text-slate-700 min-h-screen pt-32 pb-24 font-bt-regular relative overflow-hidden">
            {/* Soft Pastel Background Blobs */}
            <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-peach-100/30 blur-[130px] rounded-full -z-10 animate-pulse" style={{ backgroundColor: 'rgba(255, 224, 178, 0.3)' }} />
            <div className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] bg-blue-100/30 blur-[130px] rounded-full -z-10" style={{ backgroundColor: 'rgba(187, 222, 251, 0.3)' }} />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-lavender-50/20 blur-[150px] rounded-full -z-10" style={{ backgroundColor: 'rgba(225, 190, 231, 0.2)' }} />

            <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

                {/* RD Hero - Airy & Modern */}
                <motion.div {...fadeIn} className="max-w-4xl mx-auto text-center mb-24">
                    <div className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-white border border-orange-100 text-orange-400 text-[10px] font-bt-bold uppercase tracking-[0.3em] mb-8 shadow-sm">
                        <Sparkles className="w-3.5 h-3.5" /> Innovation Labs
                    </div>
                    <h1 className="text-5xl md:text-8xl font-bt-headline mb-8 leading-[0.9] tracking-tighter uppercase text-slate-800">
                        Research & <span className="text-orange-300 drop-shadow-sm">Development</span>
                    </h1>
                    <p className="text-slate-400 font-mont-regular text-lg max-w-2xl mx-auto leading-relaxed">
                        A mindful approach to material science. Exploring the boundaries of polymer technology with clarity and precision.
                    </p>
                </motion.div>

                {/* Main Interactive Section - Soft Glassmorphism */}
                <div className="flex flex-col lg:flex-row gap-12 bg-white/60 backdrop-blur-xl rounded-[4rem] border border-white shadow-[0_30px_100px_rgba(0,0,0,0.03)] p-6 md:p-12 min-h-[700px]">

                    {/* Sidebar Navigation - Pastel Pill Style */}
                    <div className="lg:w-1/3 lg:border-r border-slate-100/50 pr-0 lg:pr-12 py-4">
                        <div className="flex flex-col gap-3 sticky top-36">
                            <p className="text-[10px] font-bt-bold uppercase tracking-[0.3em] text-slate-300 mb-4 pl-4">Laboratory Menu</p>
                            {sections.map((section, idx) => {
                                const pastelColors = [
                                    "hover:bg-orange-50 hover:text-orange-500",
                                    "hover:bg-blue-50 hover:text-blue-500",
                                    "hover:bg-green-50 hover:text-green-500",
                                    "hover:bg-purple-50 hover:text-purple-500",
                                    "hover:bg-pink-50 hover:text-pink-500",
                                    "hover:bg-cyan-50 hover:text-cyan-500",
                                    "hover:bg-indigo-50 hover:text-indigo-500"
                                ];
                                const activePastels = [
                                    "bg-orange-50 text-orange-500 border-orange-100",
                                    "bg-blue-50 text-blue-500 border-blue-100",
                                    "bg-green-50 text-green-500 border-green-100",
                                    "bg-purple-50 text-purple-500 border-purple-100",
                                    "bg-pink-50 text-pink-500 border-pink-100",
                                    "bg-cyan-50 text-cyan-500 border-cyan-100",
                                    "bg-indigo-50 text-indigo-500 border-indigo-100"
                                ];
                                
                                return (
                                    <button
                                        key={section.id}
                                        onClick={() => setActiveTab(section.id)}
                                        className={`flex items-center gap-4 group px-6 py-5 rounded-[2rem] transition-all duration-300 text-left border ${activeTab === section.id
                                            ? activePastels[idx % activePastels.length] + " shadow-sm scale-[1.02]"
                                            : "bg-transparent text-slate-400 border-transparent " + pastelColors[idx % pastelColors.length]
                                            }`}
                                    >
                                        <div className={`p-2 rounded-xl transition-colors ${activeTab === section.id ? "bg-white" : "bg-slate-50 group-hover:bg-white"}`}>
                                            {section.icon}
                                        </div>
                                        <span className={`text-[11px] font-bt-bold uppercase tracking-widest`}>
                                            {section.id}
                                        </span>
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {/* Dynamic Content Area - Airy & Elevated */}
                    <div className="lg:w-3/4 py-4 lg:pl-16">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeTab}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                transition={{ duration: 0.4, ease: "easeOut" }}
                                className="h-full"
                            >
                                {/* Header for content */}
                                <div className="mb-14 relative inline-block">
                                    <h2 className="text-4xl font-BT-headline text-slate-800 uppercase tracking-tighter">
                                        {activeTab}
                                    </h2>
                                    <div className="absolute -bottom-2 left-0 h-1 w-full bg-orange-100/50 rounded-full" />
                                </div>

                                {/* Actual Tab Content */}
                                <div className="text-slate-600">
                                    {sections.find(s => s.id === activeTab)?.content}
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>

                {/* Footer Quote Area */}
                <div className="mt-32 text-center">
                    <p className="text-[10px] font-bt-bold uppercase tracking-[0.5em] text-slate-300">
                        Crafting Excellence · R&D Labs · 2026
                    </p>
                </div>
            </div>
        </div>
    );
}

const History = ({ className }: { className?: string }) => (
    <svg 
        xmlns="http://www.w3.org/2000/svg" 
        viewBox="0 0 24 24" 
        fill="none" 
        stroke="currentColor" 
        strokeWidth="2" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
        className={className}
    >
        <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
        <path d="M3 3v5h5" />
        <path d="M12 7v5l4 2" />
    </svg>
);
