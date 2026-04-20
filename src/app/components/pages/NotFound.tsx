import { motion } from "motion/react";
import { Home, ArrowRight, AlertTriangle, ShieldAlert } from "lucide-react";
import { Link } from "react-router";

export function NotFound() {
    return (
        <div className="bg-white min-h-screen flex items-center justify-center p-6 font-bt-regular overflow-hidden">
            <div className="max-w-4xl w-full relative">
                {/* Background Accents */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#0066FF]/5 blur-[120px] rounded-full pointer-events-none" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#FF1A24]/5 blur-[100px] rounded-full pointer-events-none" />

                <div className="relative z-10 text-center space-y-12">
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8 }}
                        className="flex flex-col items-center"
                    >
                        <div className="w-24 h-24 rounded-[2rem] bg-white border border-slate-100 shadow-2xl flex items-center justify-center text-[#FF1A24] mb-8">
                            <ShieldAlert size={48} />
                        </div>
                        <h1 className="text-[120px] md:text-[200px] font-bt-headline leading-none text-slate-100 tracking-tighter uppercase select-none">404</h1>
                        <h2 className="text-3xl md:text-5xl font-bt-headline text-slate-900 -mt-12 md:-mt-20 uppercase tracking-tight">Signal <span className="text-[#0066FF]">Lost.</span></h2>
                    </motion.div>

                    <p className="text-slate-500 font-mont-medium text-lg md:text-xl max-w-xl mx-auto leading-relaxed border-l-2 border-[#FF1A24] pl-8 text-left">
                        The resource you are looking for has been decommissioned or moved within our engineering network.
                    </p>

                    <div className="flex flex-col md:flex-row items-center justify-center gap-6">
                        <Link 
                            to="/"
                            className="h-20 px-12 rounded-3xl bg-black text-white text-[10px] font-bt-bold uppercase tracking-[0.4em] flex items-center gap-4 hover:bg-[#0066FF] transition-all shadow-xl group"
                        >
                            <Home className="w-5 h-5" /> Back to Base
                        </Link>
                        <Link 
                            to="/connect"
                            className="h-20 px-12 rounded-3xl bg-white border border-slate-100 text-slate-900 text-[10px] font-bt-bold uppercase tracking-[0.4em] flex items-center gap-4 hover:shadow-2xl transition-all group shadow-sm"
                        >
                            Report Issue for products page <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform text-[#FF1A24]" />
                        </Link>
                    </div>

                    <div className="pt-24 flex items-center justify-center gap-12 opacity-30 grayscale">
                        <div className="text-[10px] font-bt-bold uppercase tracking-[0.8em]">MMXXiv</div>
                        <div className="w-2 h-2 rounded-full bg-[#FF1A24]" />
                        <div className="text-[10px] font-bt-bold uppercase tracking-[0.8em]">Arul Group</div>
                    </div>
                </div>
            </div>
        </div>
    );
}
