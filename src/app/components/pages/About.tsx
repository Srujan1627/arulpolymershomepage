import { motion, AnimatePresence } from "motion/react";
import { 
  ShieldCheck, Target, Eye, Gem, Users, Lightbulb, Landmark, Award, Heart, 
  Newspaper, HelpCircle, ChevronRight, Factory, Globe, Microscope, MapPin, 
  Globe2, User, MessageCircle, FileText, Zap, Cpu, Settings, Database, History, Briefcase, ArrowUpRight, HeartHandshake, CheckCircle2, FlaskConical, Gauge, Binary, Quote
} from "lucide-react";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { useState, useMemo, Component, ReactNode, useEffect } from "react";
import { GradientSelector } from "../ui/gradient-selector-card";
import { InteractiveGlobe } from "../ui/interactive-globe";
import BlurText from "../ui/BlurText";
import { AnimatedText } from "../ui/animated-text";
import { AnimatedUnderline } from "../ui/animated-underline";
import CountUp from "react-countup";
import { InnovationGrid } from "../ui/innovation-grid";
import { CertificationGrid } from "../ui/certification-grid";
import { ClientTicker } from "../ui/client-ticker";
import { NewsAccordion } from "../ui/news-accordion";
import { FAQAccordion } from "../ui/faq-accordion";
import { HandWrittenTitle } from "../ui/hand-writing-text";
import ThumbnailCarousel from "../ui/thumbnail-carousel";
import ExpandCards from "../ui/expand-cards";
import { BoardCarousel } from "../ui/profile-card-testimonial-carousel";

class AboutErrorBoundary extends Component<{children: ReactNode}, {hasError: boolean}> {
  constructor(props: {children: ReactNode}) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50 p-6 pt-32">
          <div className="max-w-md w-full bg-white p-12 rounded-[3rem] shadow-2xl border border-red-100 text-center">
            <div className="w-20 h-20 rounded-3xl bg-red-50 flex items-center justify-center text-[#E31E24] mx-auto mb-8">
              <Zap className="w-10 h-10" />
            </div>
            <h1 className="text-3xl font-bt-headline text-slate-900 mb-4 uppercase tracking-tight">Oops! Something went wrong</h1>
            <p className="text-slate-500 font-mont-regular mb-10 leading-relaxed">
              We encountered an unexpected error while loading the Company profile. Our team has been notified.
            </p>
            <button 
              onClick={() => window.location.reload()}
              className="px-10 py-4 bg-[#0066FF] text-white rounded-full text-[10px] font-bt-bold uppercase tracking-[0.3em] hover:bg-[#E31E24] transition-colors shadow-xl"
              title="Aerospace & Defence"
            >
              Refresh Page
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}



export function About() {
  return (
    <AboutErrorBoundary>
      <AboutContent />
    </AboutErrorBoundary>
  );
}

function AboutContent() {
  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.8 }
  };

  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const globalPresence = [
    "Thailand", "Indonesia", "Bangladesh", "U.A.E", "Qatar", "Jordan", "Italy", "Senegal", "Congo"
  ];

  const domesticCustomers = [
    "OIL & GAS", "Aerospace & Defence", "Automobile & OEM", "Mining", "Potable Water", "Agriculture"
  ];

  const internationalCustomers = [
    "U.A.E", "THAILAND", "BANGLADESH", "INDONESIA"
  ];

  const portfolio = [
    { title: "Rubber Sheets", spec: "Natural / Nitrile / EPDM", industries: ["Mining", "Chemical"] },
    { title: "Ceramic Lagging", spec: "92% Alumina Content", industries: ["Power", "Cement"] },
    { title: "Impact Bars", spec: "UHMWPE 10-20mm Top", industries: ["Conveying", "Mining"] },
    { title: "Ceramic Impact", spec: "Heavy Duty Absorbers", industries: ["Fertilizer", "Ports"] },
    { title: "Ceramic Liners", spec: "Bonded Alumina Tiles", industries: ["Chutes", "Hoppers"] },
    { title: "Mill Liners", spec: "Custom Shield Geometry", industries: ["Grinding Mills"] },
    { title: "Arul Bond CV720", spec: "Liquid Adhesive System", industries: ["Industrial Lining"] },
  ];

  const historyItems = [
    { year: "1978", title: "Arul Polymers", desc: "Pioneer in industrial corrosion and abrasion protection. Established dominance in rubber lining solutions across India." },
    { year: "1998", title: "Arul Polymers", desc: "Strategic expansion into high-precision compounding for Aerospace, Defence, and Automotive sectors." },
    { year: "2001", title: "Aerospace & Defence Mastery", desc: "Earned prestigious CEMILAC and DGAQA approvals, officially becoming a strategic supplier for India's Aerospace and Defence sectors." },
    { year: "2015", title: "Global Infrastructure Footprint", desc: "Successfully executed high-impact industrial projects and supply chains across Thailand, Indonesia, and various regions in India." },
    { year: "2023", title: "Next-Gen Materials R&D", desc: "Inaugurated our state-of-the-art R&D center dedicated to synthesizing next-generation compounds like FKM, HNBR, and VAMAC for zero-failure performance." },
  ];


  return (
    <div className="bg-white text-slate-900 min-h-screen pt-16 md:pt-20 pb-24 font-bt-regular overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Hero Header */}
        <motion.div id="the-company" {...fadeIn} className="max-w-4xl mx-auto text-center mb-32">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-50 border border-slate-100 text-[#0066FF] text-[9px] font-bt-bold uppercase tracking-[0.3em] mb-8">
            <Landmark className="w-3 h-3" /> Estd. 1978 | Industrial Mastery
          </div>
          <h1 className="text-3xl md:text-6xl font-bt-headline mb-8 uppercase tracking-tighter leading-[0.95]">
            <span className="bg-gradient-to-r from-[#FF1A24] via-[#2D4589] to-[#0066FF] bg-clip-text text-transparent">
              Forging Excellence, <br /> 
              Shaping the Future.
            </span>
          </h1>
          <p className="text-sm md:text-lg text-slate-500 font-mont-regular max-w-2xl mx-auto leading-relaxed border-l-2 border-[#FF1A24]/45 pl-8 text-left">
            Arul Polymers (APPL) has been at the forefront of precision-engineered polymer solutions for over four decades, protecting mission-critical assets with uncompromising technical mastery across Aerospace & Defence, Mining, Potable Water and Global Industry.
          </p>
        </motion.div>

        {/* History & Strength Grid - Shifted from Quality for Better Flow */}
        <div className="grid lg:grid-cols-2 gap-8 mb-20">
            <motion.div id="about-history" {...fadeIn} className="p-10 rounded-[3.5rem] bg-white border border-slate-100 shadow-2xl relative overflow-hidden group">
                <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center text-[#0066FF] mb-8 group-hover:rotate-12 transition-transform duration-500"><History className="w-6 h-6" /></div>
                <h2 className="text-3xl font-bt-headline mb-8 uppercase tracking-tighter text-slate-900">Our <span className="text-[#0066FF]">History</span></h2>
                <div className="space-y-8">
                    {historyItems.map((item, idx, arr) => (
                        <div key={item.year} className="relative pl-10 group/item">
                            <div className={`absolute left-0 top-0 ${idx === arr.length - 1 ? 'h-3' : 'bottom-0'} w-px bg-slate-100 group-hover/item:bg-[#0066FF] transition-colors duration-500`} />
                            <div className="absolute left-[-4px] top-0 w-2 h-2 rounded-full bg-slate-200 group-hover/item:bg-[#0066FF] transition-colors duration-500" />
                            <div className="flex items-center gap-4 mb-2"><span className="text-[#0066FF] font-bt-bold text-sm uppercase tracking-widest">{item.year}</span><div className="h-px flex-1 bg-slate-50" /></div>
                            <h4 className="text-slate-900 font-bt-bold text-base mb-1 tracking-tight">{item.title}</h4>
                            <p className="text-xs text-slate-500 font-mont-regular leading-relaxed">{item.desc}</p>
                        </div>
                    ))}
                </div>
            </motion.div>

            <motion.div {...fadeIn} className="rounded-[3.5rem] bg-white border border-slate-100 shadow-2xl relative overflow-hidden group">
                <div className="px-10 pt-10 pb-6 flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-red-50 border border-red-100 flex items-center justify-center text-[#E31E24] shrink-0 group-hover:-rotate-12 transition-transform duration-500"><Users className="w-6 h-6" /></div>
                    <h2 className="text-3xl font-bt-headline uppercase tracking-tighter text-slate-900 leading-none">Organisation <span className="text-slate-400 font-bt-regular">Strength</span></h2>
                </div>
                <div className="w-full overflow-hidden bg-slate-50" style={{height: '260px'}}>
                    <ImageWithFallback src="/images/d1.png" alt="Arul Group Professionals" className="w-full h-full object-cover object-center" />
                </div>
                <div className="px-10 pt-6 relative">
                    <div className="text-[5rem] font-bt-headline text-slate-100 absolute top-2 right-6 opacity-60 leading-none pointer-events-none select-none">600+</div>
                    <h3 className="text-4xl font-bt-headline mb-3 leading-tight text-slate-900 relative z-10"><span className="text-[#E31E24]">Dedicated</span> Professionals</h3>
                    <p className="text-slate-500 font-mont-regular text-xs leading-relaxed max-w-sm mb-10 relative z-10">Our collective force driving innovation across every manufacturing touchpoint.</p>

                    <div className="grid grid-cols-3 gap-4 mb-10 relative z-10">
                        {[
                            { num: "150+", label: "Engineers", sub: "Technical Force" },
                            { num: "60+", label: "Quality", sub: "Control Experts" },
                            { num: "400+", label: "Operations", sub: "Skilled Force" }
                        ].map((stat, i) => (
                            <div key={i} className="p-4 rounded-2xl bg-slate-50 border border-slate-100 group/stat hover:border-red-100 transition-all">
                                <div className="text-xl font-bt-headline text-[#E31E24] mb-1">{stat.num}</div>
                                <div className="text-[10px] font-bt-bold text-slate-900 uppercase tracking-widest mb-1">{stat.label}</div>
                                <div className="text-[8px] text-slate-400 font-mont-regular uppercase tracking-wider">{stat.sub}</div>
                            </div>
                        ))}
                    </div>

                    <div className="space-y-4 pb-10">
                        <div className="text-[10px] font-bt-bold text-slate-400 uppercase tracking-[0.3em] mb-4">Core Strength Pillars</div>
                        <div className="flex flex-wrap gap-3">
                            {[
                                { icon: <ShieldCheck className="w-3 h-3" />, label: "Safety First" },
                                { icon: <Zap className="w-3 h-3" />, label: "Innovative Engineering" },
                                { icon: <Award className="w-3 h-3" />, label: "Zero-Defect Culture" },
                                { icon: <FlaskConical className="w-3 h-3" />, label: "State-of-the-Art R&D" }
                            ].map((pillar, i) => (
                                <div key={i} className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-slate-100 text-slate-600 shadow-sm hover:shadow-md transition-all">
                                    <div className="text-[#E31E24]">{pillar.icon}</div>
                                    <span className="text-[9px] font-bt-bold uppercase tracking-widest">{pillar.label}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </motion.div>
        </div>

        {/* Global Presence & Globe - Shifted from Quality */}
        <motion.div id="about-presence" {...fadeIn} className="mb-20 bg-white border border-slate-100 rounded-[3.5rem] p-12 md:p-16 shadow-2xl relative overflow-hidden">
            <div className="relative z-10 grid lg:grid-cols-2 gap-16 items-center">
                <div className="text-left">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-50 text-slate-400 text-[8px] font-bt-bold uppercase tracking-[0.4em] mb-8"><Globe className="w-3 h-3" /> Worldwide Footprint</div>
                    <h2 className="text-4xl md:text-7xl font-bt-headline text-slate-900 mb-6 uppercase tracking-tighter leading-none">Global <br /><span className="text-[#0066FF]">Presence</span></h2>
                    <p className="text-slate-400 text-sm font-mont-regular max-w-sm mb-10 leading-relaxed">Exporting excellence across Indonesia, Thailand, Europe, and the Middle East. Drag to explore our reach.</p>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                        {globalPresence.map(country => (
                            <div key={country} className="flex items-center gap-3 font-bt-bold text-slate-900 uppercase tracking-widest text-[9px]"><div className="w-1 h-1 rounded-full bg-[#E31E24]" /> {country}</div>
                        ))}
                    </div>
                </div>
                <div className="aspect-square flex items-center justify-center min-h-[400px] relative">
                    <InteractiveGlobe size={420} />
                    <div className="absolute bottom-4 text-center"><div className="text-[#0066FF] font-bt-bold text-[8px] uppercase tracking-[0.5em]">Unified for Success</div></div>
                </div>
            </div>
        </motion.div>

        {/* Market Reach - Beautified & Expanded */}
        <motion.div {...fadeIn} className="mb-40 relative rounded-[4rem] overflow-hidden">
            <div className="absolute inset-0 bg-slate-50 border border-slate-100 -z-10" />
            <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[#0066FF]/5 to-transparent -z-10" />
            
            <div className="p-12 md:p-20">
                <div className="max-w-4xl mx-auto text-center mb-20">
                    <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white border border-slate-100 shadow-sm text-[#0066FF] text-[10px] font-bt-bold uppercase tracking-[0.4em] mb-8">
                        <Globe2 className="w-4 h-4" /> Global Footprint
                    </div>
                    <h2 className="text-4xl md:text-7xl font-bt-headline uppercase tracking-tighter text-slate-900 mb-6 leading-tight">
                        Market <span className="text-[#0066FF]">Reach</span>
                    </h2>
                    <p className="text-slate-500 font-mont-regular text-lg max-w-2xl mx-auto leading-relaxed">
                        Extending industrial excellence across specialized domestic sectors and key international emerging markets.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
                    {/* Domestic Excellence */}
                    <motion.div 
                        whileHover={{ y: -5 }}
                        className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-xl group relative overflow-hidden"
                    >
                        <div className="absolute top-0 right-0 p-8 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity">
                            <Landmark className="w-24 h-24" />
                        </div>
                        <div className="flex items-center gap-4 mb-10">
                            <div className="w-12 h-12 rounded-2xl bg-slate-900 text-white flex items-center justify-center shadow-lg">
                                <Target className="w-6 h-6" />
                            </div>
                            <h3 className="text-2xl font-bt-headline uppercase tracking-tight text-slate-900">Domestic <span className="text-[#E31E24]">Excellence</span></h3>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {domesticCustomers.map((c) => (
                                <div key={c} className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-transparent hover:border-[#E31E24]/20 hover:bg-white transition-all">
                                    <div className="w-1.5 h-1.5 rounded-full bg-[#E31E24]" />
                                    <span className="text-[10px] md:text-[11px] font-bt-bold uppercase tracking-widest text-slate-700">{c}</span>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    {/* International Markets */}
                    <motion.div 
                        whileHover={{ y: -5 }}
                        className="bg-slate-900 p-10 rounded-[3rem] border border-white/5 shadow-2xl group relative overflow-hidden"
                    >
                        <div className="absolute top-0 right-0 p-8 opacity-[0.05] group-hover:opacity-[0.1] transition-opacity">
                            <Globe className="w-24 h-24 text-white" />
                        </div>
                        <div className="flex items-center gap-4 mb-10">
                            <div className="w-12 h-12 rounded-2xl bg-[#0066FF] text-white flex items-center justify-center shadow-lg">
                                <Globe2 className="w-6 h-6" />
                            </div>
                            <h3 className="text-2xl font-bt-headline uppercase tracking-tight text-white">International <span className="text-[#0066FF]">Markets</span></h3>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {internationalCustomers.map((c) => (
                                <div key={c} className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-transparent hover:border-[#0066FF]/40 hover:bg-white/10 transition-all">
                                    <div className="w-1.5 h-1.5 rounded-full bg-[#0066FF]" />
                                    <span className="text-[10px] md:text-[11px] font-bt-bold uppercase tracking-widest text-white/80">{c}</span>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>
        </motion.div>

        {/* The LEAD Philosophy - Interactive Stack */}
        <section className="mb-40">
          <div className="text-center mb-20 px-4">
            <h2 className="text-slate-400 text-xs font-bt-bold uppercase tracking-[0.4em] mb-4">The Arul Philosphy</h2>
            <AnimatedText 
              text="Why Arul Group Leads"
              textClassName="text-[#0066FF] text-3xl md:text-5xl font-bt-headline uppercase tracking-tighter"
              underlineClassName="hidden"
              duration={0.03}
              delay={0.02}
              className="justify-center"
            />
          </div>

          <ExpandCards 
            items={[
              { 
                title: "LEAD BY PRESENCE", 
                description: "Offering wide-ranging services in Aerospace & Defence, Automobile, Agriculture, Mining, Potable Water & Industrial sectors global-scale.",
              },
              { 
                title: "LEAD BY QUALITY", 
                description: "International Standard Quality Management. IATF 16949, ISO 9001:2015, WRAS, BIS & IS certifed with comprehensive QC programs.",
              },
              { 
                title: "LEAD BY TECHNOLOGY", 
                description: "Adapting granular form chemicals & computerized semi-automatic weighing for zero manual errors and dust-free environments.",
              },
              { 
                title: "LEAD BY RESEARCH", 
                description: "Quick adaptation of technology to offer international standard products. Specialized in raw material verification (Mooney Viscosity, Rheometer).",
              },
              { 
                title: "LEAD BY FACILITIES", 
                description: "State-of-the-art testing. Kneader 55L, Calenders 54\", Vacuum Compression & Plastic Injection Moulding (MA2500).",
              },
              { 
                title: "LEAD BY RELATIONSHIPS", 
                description: "Extremely strong and robust relationships with Global OEMs, ensuring consistent repeat business across 4+ decades.",
              }
            ]}
          />
        </section>
      {/* Board of Directors */}
        <section id="leadership" className="mb-40">
          <div className="text-center mb-16 px-4">
             <div className="text-[#0066FF] text-[10px] font-bt-bold uppercase tracking-[0.5em] mb-4">The Governance</div>
            <h2 className="text-4xl md:text-5xl lg:text-7xl font-bt-headline tracking-tighter uppercase leading-none bg-gradient-to-r from-[#0066FF] to-[#FF1A24] bg-clip-text text-transparent pb-6 inline-block">
               Board of Directors
            </h2>
          </div>
          <BoardCarousel />
        </section>

        {/* Heritage & Group Identity Section — Enhanced with Color & Gradients */}
        <section className="mb-20 py-16 bg-gradient-to-br from-[#F1F5F9] via-white to-[#F8FAFC] relative overflow-hidden border-y border-slate-100">
             <div className="max-w-6xl mx-auto px-4">
                 <div className="bg-white rounded-[3.5rem] p-10 md:p-14 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.06)] border border-slate-100/50 flex flex-col lg:flex-row items-center gap-10 lg:gap-16 relative overflow-hidden">
                     {/* Decorative Elements */}
                     <div className="absolute top-0 right-0 w-80 h-80 bg-[#0066FF]/10 blur-[120px] rounded-full -z-10" />
                     <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#FF1A24]/5 blur-[120px] rounded-full -z-10" />

                     {/* Left Column: Heritage Visual - Compact */}
                     <div className="w-full lg:w-[320px] shrink-0">
                         <div className="rounded-[2.2rem] overflow-hidden shadow-2xl bg-white border border-slate-50 flex flex-col group">
                             <div className="aspect-square w-full relative overflow-hidden">
                                 <img 
                                    src="/images/a7.png" 
                                    alt="The Founders Legacy" 
                                    className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:scale-105" 
                                 />
                                 <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                             </div>
                             <div className="bg-[#000F29] p-7 md:p-8">
                                 <p className="text-white/90 font-mont-medium text-xs md:text-sm leading-relaxed italic">
                                    "Our legacy is defined by the structures we build and the trust we earn with every client."
                                 </p>
                             </div>
                         </div>
                     </div>

                     {/* Right Column: Narrative & Entities */}
                     <div className="flex-1 flex flex-col items-center">
                         {/* Brand Mark - Enlarged Branding */}
                         <div className="flex flex-col items-center mb-10">
                             <div className="w-20 md:w-28">
                                <img src="/images/arul_group_log.webp" alt="Arul Group Branding" className="w-full h-auto object-contain" />
                             </div>
                         </div>

                         <div className="text-center mb-10 max-w-2xl px-4">
                            <h2 className="text-2xl md:text-3xl font-bt-headline text-slate-900 leading-[1.1] uppercase tracking-tighter mb-4">
                                A Legacy Built on Trust and <br /> <span className="text-[#0066FF]">Engineering Excellence</span>
                            </h2>
                            <p className="text-slate-500 font-mont-medium text-sm md:text-base leading-relaxed">
                                Neo Heights, part of the Arul Group, offers civil, PEB, interior, and MEP solutions focused on quality and long-term value.
                            </p>
                         </div>

                         {/* Compact Entity Rack */}
                         <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full">
                             {[
                                 { path: "/images/logo.png", name: "Arul Polymers" },
                                 { path: "/images/a1.png", name: "Arul Rubbers" }, 
                                 { path: "/images/a4.png", name: "Neo Heights" }
                             ].map((logo, i) => (
                                 <div key={i} className="bg-slate-50/80 backdrop-blur-sm rounded-2xl p-5 flex flex-col items-center justify-center aspect-[2.2/1] border border-slate-100 group hover:bg-white hover:shadow-lg transition-all duration-300">
                                     <img src={logo.path} alt={logo.name} className="max-h-[50%] max-w-[80%] object-contain filter grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-300" />
                                     <span className="mt-2.5 text-[6px] font-bt-bold uppercase tracking-[0.2em] text-slate-300 group-hover:text-slate-500 transition-colors uppercase">{logo.name}</span>
                                 </div>
                             ))}
                         </div>
                     </div>
                 </div>
             </div>
        </section>

        <div id="certifications">
          <CertificationGrid />
        </div>

        {/* CSR Initiatives */}
        <div id="csr" className="mb-40">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div className="max-w-2xl px-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-100/80 border border-red-100 text-[#FF1A24] text-[10px] font-bt-bold uppercase tracking-[0.2em] mb-6 shadow-xl">
                Community First
              </div>
              <h2 className="text-4xl md:text-6xl font-bt-headline text-slate-900 uppercase tracking-tighter leading-none mb-6">
                CSR <span className="text-[#FF1A24]">Initiatives</span>
              </h2>
              <p className="text-lg text-slate-500 font-mont-regular leading-relaxed">
                Supporting local education, healthcare, and sustainable environmental practices. We believe in growth that includes our community.
              </p>
            </div>
          </div>

            <ThumbnailCarousel />
        </div>

        {/* Latest News */}
        <div id="news" className="mb-40">
          <div className="flex justify-between items-center mb-10 px-4">
            <div>
              <BlurText 
                text="Latest News"
                className="text-4xl md:text-5xl font-bt-headline text-slate-900 tracking-tighter uppercase leading-none"
                delay={50}
                animateBy="words"
                direction="bottom"
              />
              <div className="h-1 w-12 bg-[#0066FF] mt-4" />
            </div>
            <div className="p-4 rounded-2xl bg-blue-50">
              <Newspaper className="text-[#0066FF] w-6 h-6 " />
            </div>
          </div>
          <NewsAccordion />
        </div>

        {/* FAQs */}
        <section className="mb-40 px-4">
          <div className="max-w-4xl mx-auto text-center mb-24 relative z-10">

            <motion.h2 
              initial={{ opacity: 0, filter: 'blur(20px)', y: 20 }}
              whileInView={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="text-4xl md:text-5xl font-bt-headline text-slate-900 tracking-tighter uppercase leading-none mb-6 justify-center flex flex-wrap gap-x-3"
            >
              <span>Frequently Asked</span> <span className="text-[#FF1A24]">Questions</span>
            </motion.h2>
            
            <div className="flex items-center justify-center gap-4">
              <div className="h-px w-10 bg-slate-100" />
              <p className="text-[10px] font-bt-bold text-slate-300 uppercase tracking-[0.3em]">Support & Clarity</p>
              <div className="h-px w-10 bg-slate-100" />
            </div>
          </div>
          
          <FAQAccordion />
        </section>

      </div>
    </div>
  );
}
