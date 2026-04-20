/// <reference path="../../types/lordicon.d.ts" />
import { useRef } from "react";
import { ShieldCheck } from "lucide-react";
import { Link } from "react-router";
import { motion, useScroll, useTransform } from "motion/react";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import ThumbnailCarousel from "../ui/thumbnail-carousel";
import { HeroVideo } from "../ui/HeroVideo";
import { ImageAutoSlider } from "../ui/image-auto-slider";
import { Button as MovingBorderButton } from "../ui/moving-border";
import CountUp from "react-countup";





export function Home() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const productsRef = useRef<HTMLDivElement>(null);
  const aboutRef = useRef<HTMLElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: aboutRef,
    offset: ["start end", "end start"]
  });

  const aboutImageY = useTransform(scrollYProgress, [0, 1], [0, -50]);

  const industries = [
    { title: "Automobile & OEM", desc: "Precision engine mounts, gaskets, and specialized seals", src: "/images/pr5.jpg", alt: "Automobile" },
    { title: "Mining & Mineral", desc: "Ball Mill Liners, impact bars, and heavy-duty wear protection", src: "/images/pr2.png", alt: "Mining" },
    { title: "Water Desalination", desc: "WRAS-approved potable water solutions and seals", src: "/images/pr4.jpg", alt: "Water" },
    { title: "Power Plants (FGD)", desc: "High-performance slurry pipes and chemical protection", src: "/images/i3.png", alt: "Power" },
    { title: "Agriculture", desc: "Durable polymer compounds for modern farming machinery", src: "/images/i4.png", alt: "Agriculture" },
  ];

  const containerVariants: any = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants: any = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { 
        duration: 0.8, 
        ease: [0.16, 1, 0.3, 1]
      } 
    }
  };

  return (
    <div className="bg-white text-slate-800 min-h-screen pt-14 md:pt-[72px] pb-24 font-bt-regular overflow-x-hidden">
      
      {/* Hero Video Section */}
      <HeroVideo />

      {/* Hero Section Replaces Video for this Theme */}
      <section className="relative overflow-hidden pt-32 pb-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
            <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="inline-flex items-center gap-3 px-6 py-2 rounded-[5px] bg-[#E0F7FA] border border-[#00B4D8] text-[#00B4D8] text-[10px] font-bt-bold uppercase tracking-[0.4em] mb-10 shadow-sm"
            >
                Industrial Excellence Since 1978
            </motion.div>
            <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-4xl md:text-7xl font-bt-headline text-[#0A192F] uppercase tracking-tighter leading-tight mb-8"
            >
                Precision Engineered <br /> <span className="text-[#00B4D8]">Polymer Solutions</span>
            </motion.h1>
            <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="text-lg md:text-2xl text-slate-500 font-mont-regular leading-relaxed max-w-4xl mx-auto mb-12"
            >
                India's foremost specialist in corrosion protection, material handling, and industrial rubber components for global infrastructure.
            </motion.p>
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="flex justify-center"
            >
                <button
                    onClick={() => {
                      const footer = document.getElementById('footer');
                      footer?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="px-12 py-5 bg-[#00B4D8] text-[#0A192F] font-bt-bold uppercase tracking-[0.3em] rounded-[5px] shadow-xl hover:bg-[#0A192F] hover:text-white transition-all active:scale-95"
                >
                    Explore Solutions
                </button>
            </motion.div>
        </div>
      </section>

      {/* Engineering Excellence Stats Bar */}
      <section className="relative overflow-hidden py-20 bg-white">
        {/* Abstract background mesh */}
        <div className="absolute inset-0 opacity-30">
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_20%_30%,rgba(255,255,255,0.6)_0,transparent_50%)]" />
            <div className="absolute bottom-0 right-0 w-full h-full bg-[radial-gradient(circle_at_80%_70%,rgba(255,255,255,0.6)_0,transparent_50%)]" />
        </div>

        <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }}
            variants={containerVariants}
            className="max-w-7xl mx-auto px-4 text-center relative z-10"
        >
            <motion.h2 variants={itemVariants} className="text-3xl md:text-5xl font-bt-headline text-[#37474F] mb-10 tracking-tighter leading-tight uppercase">
                Engineering Excellence in Rubber <br /> & Polymer Solutions
            </motion.h2>
            <motion.p variants={itemVariants} className="text-[#78909C] text-lg md:text-xl max-w-4xl mx-auto mb-20 font-mont-regular leading-relaxed uppercase tracking-widest">
                Industry-leading innovation in corrosion protection, material handling, and industrial rubber components.
            </motion.p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
                <div className="bg-white p-12 border border-[#00B4D8]/20 rounded-[5px] text-center shadow-sm">
                    <div className="text-6xl font-bt-bold text-[#00B4D8] mb-2"><CountUp end={45} duration={2} />+</div>
                    <div className="text-[#0A192F] text-[10px] uppercase tracking-[0.4em] font-bt-bold">Years Experience</div>
                </div>
                <div className="bg-white p-12 border border-[#00B4D8]/20 rounded-[5px] text-center shadow-sm">
                    <div className="text-6xl font-bt-bold text-[#00B4D8] mb-2"><CountUp end={500} duration={2} />+</div>
                    <div className="text-[#0A192F] text-[10px] uppercase tracking-[0.4em] font-bt-bold">Global Clients</div>
                </div>
                <div className="bg-white p-12 border border-[#00B4D8]/20 rounded-[5px] text-center shadow-sm">
                    <div className="text-6xl font-bt-bold text-[#00B4D8] mb-2">100%</div>
                    <div className="text-[#0A192F] text-[10px] uppercase tracking-[0.4em] font-bt-bold">Quality Assured</div>
                </div>
            </div>

            {/* Explore Solutions button removed as requested */}
        </motion.div>
      </section>

      <div className="h-px w-full bg-[#00B4D8]/20" />

      {/* Industries We Serve Section */}
      <section className="py-20 bg-[#E0F7FA] relative overflow-hidden selection:bg-[#00B4D8] selection:text-[#0A192F]">
        {/* Dotted Mesh Overlay */}
        <div 
            className="absolute inset-0 opacity-20 pointer-events-none" 
            style={{ 
                backgroundImage: 'radial-gradient(circle at 1.5px 1.5px, #ffffff 1px, transparent 0)', 
                backgroundSize: '24px 24px' 
            }} 
        />
        
        <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-7xl mx-auto px-4 relative z-10"
        >
            <div className="text-center mb-16 px-4 md:px-0">
                <div className="flex flex-col items-center">
                  <motion.div 
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      className="inline-flex items-center gap-3 px-6 py-2 rounded-[6px] bg-[#E8F5F7] border border-[#C8E6EA] text-[#0A4A52] text-[10px] font-bt-bold uppercase tracking-[0.4em] mb-12 shadow-sm"
                  >
                      <div className="w-1.5 h-1.5 rounded-full bg-[#0E7A8A]" />
                      Global Industries We Transform
                  </motion.div>
                  <motion.h2 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="text-4xl md:text-7xl font-bt-headline uppercase tracking-tighter text-[#0A192F] mb-8 leading-[1.1]"
                  >
                    Global Industries <br /> <span className="text-[#00B4D8]">We Transform</span>
                  </motion.h2>
                  <motion.p 
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 }}
                    className="text-lg md:text-xl text-[#0A192F]/60 font-mont-regular leading-relaxed max-w-2xl text-center uppercase tracking-widest"
                  >
                    Dedicated professionals driving industrial excellence across the globe with precision rubber components.
                  </motion.p>
                </div>
            </div>

            <div className="mt-20">
                <ImageAutoSlider 
                    items={industries}
                    duration={40}
                />
            </div>
        </motion.div>
      </section>

      <div className="h-px w-full bg-[#C8E6EA]" />

      {/* About Us Section */}
      <section ref={aboutRef} className="pt-32 pb-32 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4">
            <motion.div 
                initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="mb-16"
            >
                <div className="flex flex-col md:flex-row items-baseline gap-6 mb-16">
                    <h3 className="text-[#0A192F] text-6xl md:text-9xl font-bt-headline uppercase tracking-tighter leading-none m-0">About <span className="text-[#00B4D8]">Us</span></h3>
                    <div className="h-px flex-grow bg-[#00B4D8]/20" />
                    <span className="text-[#00B4D8] font-bt-bold text-xs uppercase tracking-[0.4em] shrink-0">Legacy Since 1978</span>
                </div>
            </motion.div>

            <div className="flex flex-col lg:flex-row gap-16 items-start">
                <div className="lg:w-[55%] space-y-12">
                    <motion.div 
                        initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
                        className="relative pl-8 border-l border-[#00B4D8]/30"
                    >
                        <div className="absolute -left-[3px] top-0 w-[6px] h-[6px] bg-[#00B4D8]" />
                        <h4 className="text-[#00B4D8] font-bt-bold text-lg uppercase mb-4 tracking-widest opacity-80">1978 — Inception</h4>
                        <p className="text-xl md:text-2xl font-mont-regular text-slate-500 leading-relaxed">
                            Founded in the year 1978, <span className="text-[#0A192F] font-bt-bold">Arul Polymers</span> has been one of the earliest Companies in India to understand that Corrosion and Abrasion caused damages.
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="bg-[#E0F7FA] p-10 rounded-[5px] border border-[#00B4D8]/30 relative group overflow-hidden transition-all duration-500">
                            <h4 className="text-[#0A192F] font-bt-bold text-sm uppercase mb-4 tracking-widest">Evolution</h4>
                            <p className="text-slate-500 font-mont-regular text-base leading-relaxed">
                                Since then, <span className="font-bold text-[#0A192F]">Arul Polymers</span> has gone on to become India’s foremost Rubber Lining Companies.
                            </p>
                        </div>

                        <div className="bg-[#E0F7FA] p-10 rounded-[5px] border border-[#00B4D8]/30 relative group overflow-hidden transition-all duration-500">
                            <h4 className="text-[#0A192F] font-bt-bold text-sm uppercase mb-4 tracking-widest">1998 — Expansion</h4>
                            <p className="text-slate-500 font-mont-regular text-base leading-relaxed">
                                <span className="font-bold text-[#0A192F]">Arul Polymers</span> founded in the year of 1998 to support compounding & calendering operations.
                            </p>
                        </div>
                    </div>

                    <motion.div 
                        initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                        className="space-y-6"
                    >
                        <p className="text-lg md:text-xl font-mont-regular text-slate-500 leading-relaxed max-w-2xl">
                            Now <span className="text-[#00B4D8] font-bt-bold">Arul Polymers</span> specializes in Molded Rubber components for Automotive, Aerospace & Defence, Mining, Potable Water, Agriculture & Industrial sectors.
                        </p>
                        
                        <div className="flex flex-wrap items-center gap-6 pt-4">
                            <div className="px-8 py-5 bg-[#E0F7FA] rounded-[5px] border border-[#00B4D8]/30 flex items-center gap-4 transition-all hover:bg-white">
                                <ShieldCheck className="text-[#00B4D8] w-6 h-6" />
                                <span className="font-bt-bold text-[#0A192F] text-xs md:text-sm uppercase tracking-widest">
                                    IATF 16949 & ISO 9001:2015 CERTIFIED
                                </span>
                            </div>
                            <div className="flex gap-6">
                                <motion.img whileHover={{ scale: 1.1 }} src="/images/TUV SUD.png" alt="TUV SUD" className="h-16 md:h-20 w-auto transition-all drop-shadow-sm" />
                                <motion.img whileHover={{ scale: 1.1 }} src="/images/TUV SUD ISO.png" alt="TUV SUD ISO" className="h-16 md:h-20 w-auto transition-all drop-shadow-sm" />
                            </div>
                        </div>
                    </motion.div>
                </div>

                <motion.div 
                    style={{ y: aboutImageY }}
                    className="lg:w-[45%] relative mt-20 lg:mt-0"
                >
                    <div className="relative z-10 rounded-[48px] overflow-hidden shadow-2xl border-4 border-[#E8F5F7]">
                        <ImageWithFallback src="/images/TCP78.jpg" alt="Arul Polymers Manufacturing Facility" className="w-full h-[650px] object-contain bg-white p-12" />
                        <div className="absolute inset-0 bg-[#0A4A52]/5" />
                    </div>
                    {/* Pinterest-y Overlapping Badge */}
                    <div className="absolute -bottom-6 -left-6 z-20 bg-[#0A192F] p-10 rounded-[5px] shadow-2xl border border-white/10 max-w-[200px] text-white">
                        <div className="text-6xl font-bt-bold text-[#00B4D8] leading-none mb-2">
                            <CountUp end={45} duration={1.5} enableScrollSpy scrollSpyOnce />+
                        </div>
                        <div className="text-[12px] font-bt-bold uppercase tracking-[0.2em] text-[#E0F7FA] leading-tight">Years Industrial Presence</div>
                    </div>
                    {/* Decorative element */}
                    <div className="absolute -bottom-8 -left-8 w-48 h-48 bg-[#E8F5F7] rounded-full -z-10" />
                </motion.div>
            </div>
        </div>
      </section>



      <div className="h-px w-full bg-[#00B4D8]/20" />

      {/* Final CTA Section - CTA Band Rule */}
      <section className="py-32 relative overflow-hidden bg-white mt-12">
        {/* Subtle Architecture Grid */}
        <div 
          className="absolute inset-0 opacity-[0.03] pointer-events-none" 
          style={{ 
            backgroundImage: `linear-gradient(#0066FF 1px, transparent 1px), linear-gradient(90deg, #0066FF 1px, transparent 1px)`,
            backgroundSize: '40px 40px' 
          }} 
        />
        
        <div className="max-w-6xl mx-auto px-4 text-center relative z-10">
            <motion.div
                initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="inline-block px-6 py-2 rounded-[5px] bg-[#E0F7FA] border border-[#00B4D8]/30 text-[#00B4D8] text-[10px] font-bt-bold uppercase tracking-[0.5em] mb-12 shadow-sm"
            >
                Start Your Partnership
            </motion.div>

            <motion.h2 
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-4xl md:text-7xl font-bt-headline text-[#0A192F] mb-8 tracking-tighter leading-none uppercase"
            >
                Innovating Connections, <br /> Building <span className="text-[#00B4D8]">Excellence</span>
            </motion.h2>

            <div className="w-20 h-1 bg-[#00B4D8] mx-auto mb-12 rounded-full" />

            <motion.p 
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="text-slate-500 font-mont-regular mb-16 max-w-2xl mx-auto leading-relaxed text-sm md:text-base uppercase tracking-widest opacity-80"
            >
                Unlock peak efficiency and performance with our <br className="hidden md:block" /> precision-engineered polymer solutions.
            </motion.p>
            
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="flex justify-center"
            >
                <Link 
                    to="/connect"
                    className="group relative px-16 py-6 bg-[#00B4D8] text-[#0A192F] font-bt-bold uppercase tracking-[0.4em] text-xs rounded-[5px] shadow-[0_20px_40px_-15px_rgba(0,180,216,0.3)] hover:bg-[#0A192F] hover:text-white transition-all duration-500 active:scale-95 flex items-center gap-4 overflow-hidden"
                >
                    <span>Partner with Us</span>
                    <div className="w-1 h-1 bg-[#0A192F] group-hover:bg-white rounded-full transition-colors" />
                </Link>
            </motion.div>
        </div>
      </section>

      {/* CSR Initiatives Section */}
      <section id="csr" className="py-20 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4">
            <div className="flex flex-col md:flex-row items-center justify-between mb-20 gap-12 text-[#0A192F]">
                <div className="max-w-xl text-center md:text-left">
                    <span className="inline-block px-6 py-2 rounded-[5px] bg-[#0A192F] text-[#00B4D8] text-[10px] font-bt-bold uppercase tracking-[0.4em] mb-8">
                        Social Responsibility
                    </span>
                    <h2 className="text-5xl md:text-8xl font-bt-headline uppercase tracking-tighter leading-none mb-10">
                        CSR <span className="text-[#00B4D8]">Initiatives</span>
                    </h2>
                    <p className="text-xl text-slate-500 font-mont-regular leading-relaxed uppercase tracking-widest leading-loose">
                        Supporting local education, healthcare, and sustainable environmental practices.
                    </p>
                </div>
                <div className="hidden md:block w-px h-64 bg-[#00B4D8]/20" />
                <div className="flex flex-col gap-4 max-w-xs">
                    <div className="text-slate-400 font-bt-bold text-xs uppercase tracking-widest">Featured Initiative</div>
                    <div className="text-[#0A192F] text-3xl font-bt-headline uppercase tracking-tighter">Empowering Local Education</div>
                </div>
            </div>

            <ThumbnailCarousel />
        </div>
      </section>
    </div>
  );
}
