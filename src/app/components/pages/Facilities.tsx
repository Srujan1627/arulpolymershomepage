import { motion } from "motion/react";
import { Factory, Cpu, Zap, Pickaxe } from "lucide-react";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { FacilityShowcase } from "../ui/facility-carousel";

export function Facilities() {
    const fadeIn = {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: { duration: 0.8 }
    };

    return (
        <div className="bg-white text-slate-900 min-h-screen pt-32 pb-24 font-bt-regular overflow-x-hidden">
            <div className="max-w-[1700px] mx-auto px-4 sm:px-6 lg:px-8">
                
                {/* Header Section */}
                <motion.div {...fadeIn} className="max-w-4xl mx-auto text-center mb-32">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100/80 border border-blue-100 text-[#0066FF] text-[10px] font-bt-bold uppercase tracking-[0.2em] mb-8 shadow-xl">
                        <Factory className="w-3 h-3" /> Technical Infrastructure
                    </div>
                    <motion.h1 
                        initial={{ opacity: 0, filter: 'blur(20px)', y: 20 }}
                        whileInView={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        className="text-4xl md:text-6xl font-bt-headline mb-8 leading-[1.1] tracking-tight uppercase bg-gradient-to-r from-[#FF1A24] to-[#0066FF] bg-clip-text text-transparent px-2 py-2 inline-block"
                    >
                        Precision In Every Process
                    </motion.h1>
                    <div className="flex flex-wrap items-center justify-center gap-6 mb-8 uppercase tracking-widest text-[10px] font-bt-bold text-slate-400">
                        <span className="flex items-center gap-2"><CheckCircle2 className="w-3 h-3 text-[#FF1A24]" /> 600+ Professionals</span>
                        <span className="flex items-center gap-2"><CheckCircle2 className="w-3 h-3 text-[#FF1A24]" /> Established 1978</span>
                        <span className="flex items-center gap-2"><CheckCircle2 className="w-3 h-3 text-[#FF1A24]" /> IATF 16949 Certified</span>
                    </div>
                    <p className="text-lg md:text-xl text-slate-500 font-mont-regular leading-relaxed max-w-2xl mx-auto">
                        Arul Polymers operates state-of-the-art manufacturing hubs, combining cutting-edge technology with decades of engineering mastery to deliver world-class polymer solutions.
                    </p>
                </motion.div>

                {/* Facilities Premium Showcase */}
                <div className="mb-48">
                    <FacilityShowcase />
                </div>

            </div>
        </div>
    );
}

const CheckCircle2 = ({ className }: { className?: string }) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/><path d="m9 12 2 2 4-4"/></svg>;
const Droplets = ({ className }: { className?: string }) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M7 16.3c2.2 0 4-1.8 4-4 0-3.3-4-6-4-6s-4 2.7-4 6c0 2.2 1.8 4 4 4Z"/><path d="M17 14.5c1.1 0 2-.9 2-2 0-1.7-2-3-2-3s-2 1.3-2 3c0 1.1.9 2 2 2Z"/><path d="M13 21c1.1 0 2-.9 2-2 0-1.7-2-3-2-3s-2 1.3-2 3c0 1.1.9 2 2 2Z"/></svg>;
