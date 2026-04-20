import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, Mail, Facebook, Linkedin, Twitter, ChevronLeft, ChevronRight } from 'lucide-react';

export function FloatingSocials() {
    const [isOpen, setIsOpen] = useState(false);

    const socials = [
        { icon: <Phone size={18} />, label: "Call", href: "tel:+919994555845" },
        { icon: <Mail size={18} />, label: "Email", href: "mailto:bdh@arulpolymers.com" },
        { icon: <Facebook size={18} />, label: "Facebook", href: "https://www.facebook.com/people/Arul-Polymers/100069847757821/" },
        { icon: <Twitter size={18} />, label: "X", href: "https://x.com/arulpolymers" },
        { icon: <Linkedin size={18} />, label: "LinkedIn", href: "https://www.linkedin.com/company/arul-group-/" },
    ];

    return (
        <div className="fixed right-0 top-1/2 -translate-y-1/2 z-[100] flex flex-row-reverse items-center origin-right scale-95 md:scale-100">
            <button 
                onClick={() => setIsOpen(!isOpen)}
                className={`
                    relative z-[101]
                    py-8 px-3 flex flex-col items-center justify-center transition-all duration-500
                    bg-gradient-to-br from-[#FF1A24] to-[#0066FF]
                    text-white rounded-l-2xl shadow-xl border border-white/20 border-r-0
                    hover:pl-6 active:scale-95
                `}
            >
                <div className="flex flex-col items-center gap-4">
                    <motion.div
                        animate={{ rotate: isOpen ? 180 : 0 }}
                        transition={{ duration: 0.4, ease: "anticipate" }}
                    >
                        <ChevronLeft size={14} />
                    </motion.div>
                    
                    <span className="[writing-mode:vertical-rl] text-[9px] font-bt-bold tracking-[0.4em] uppercase select-none">
                        {isOpen ? 'CLOSE' : 'CONNECT'}
                    </span>
                </div>
            </button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div 
                        initial={{ x: 20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        exit={{ x: 20, opacity: 0 }}
                        transition={{ type: "spring", damping: 25, stiffness: 200 }}
                        className="bg-white/95 backdrop-blur-xl p-2 rounded-l-2xl shadow-[-15px_0_40px_-10px_rgba(0,0,0,0.3)] border border-r-0 border-slate-200 flex flex-col gap-2 z-[99]"
                    >
                        {socials.map((item, i) => (
                            <motion.a 
                                key={i} 
                                href={item.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                initial={{ scale: 0, x: 10 }}
                                animate={{ scale: 1, x: 0 }}
                                transition={{ delay: i * 0.05, type: "spring" }}
                                whileHover={{ scale: 1.1, x: -5, backgroundColor: '#0066FF', color: '#fff' }}
                                className="w-11 h-11 flex items-center justify-center rounded-xl bg-slate-50 text-slate-600 transition-all border border-slate-100 shadow-sm"
                                title={item.label}
                            >
                                {item.icon}
                            </motion.a>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
