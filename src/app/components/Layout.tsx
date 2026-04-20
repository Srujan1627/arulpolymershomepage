import { Outlet, Link, useLocation } from "react-router";
import { Menu, X, ChevronDown } from "lucide-react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "../../lib/utils";
import { MenuBar } from "./ui/glow-menu";
import { Home, Users, Package, Phone, FileText, Award, Microscope, Factory, MapPin, Mail, Globe, FlaskConical, Briefcase, ChevronLeft, Facebook, Linkedin, Twitter } from "lucide-react";

import { FloatingSocials } from "./ui/FloatingSocials";

export function Layout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [connectPanelOpen, setConnectPanelOpen] = useState(false);
  const [enquiryModalOpen, setEnquiryModalOpen] = useState(false);
  const location = useLocation();
  const isHomePage = location.pathname === "/";

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  // Handle hash scroll for submenus
  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace("#", "");
      
      // Use a longer timeout and check for element repeatedly if necessary
      const scrollToElement = () => {
        const element = document.getElementById(id);
        if (element) {
          const header = document.querySelector('header');
          const headerHeight = header ? header.offsetHeight : 120;
          const elementPosition = element.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - headerHeight - 30;

          window.scrollTo({
            top: offsetPosition,
            behavior: "smooth"
          });
          return true;
        }
        return false;
      };

      // Try immediately
      if (!scrollToElement()) {
        // If not found, try again after a few intervals (helps with delayed rendering)
        let attempts = 0;
        const interval = setInterval(() => {
          attempts++;
          if (scrollToElement() || attempts > 10) {
            clearInterval(interval);
          }
        }, 100);
      }
    }
  }, [location.hash, location.pathname]);

  const navigation = [
    { name: "Home", path: "/", icon: Home, color: "#0066FF" },
    { 
      name: "About Us", 
      path: "/about", 
      icon: Users, 
      color: "#FF1A24",
      submenu: [
        { name: "Our Company", path: "/about#the-company" },
        { name: "Our History", path: "/about#about-history" },
        { name: "Global Presence", path: "/about#about-presence" },
        { name: "Leadership", path: "/about#leadership" },
        { name: "Certifications", path: "/about#certifications" },
        { name: "CSR Initiatives", path: "/about#csr" }
      ]
    },
    { 
      name: "Industries", 
      path: "/industries", 
      icon: FileText, 
      color: "#0066FF",
      submenu: [
        { name: "Aerospace & Defence", path: "/industries/aerospace" },
        { name: "Automobile & OEM", path: "/industries/automobile" },
        { name: "Mining", path: "/industries/mining" },
        { name: "Potable Water", path: "/industries/water" },
        { name: "Oil & Gas", path: "/industries/oil-gas" },
        { name: "Agriculture", path: "/industries/agri" }
      ]
    },
    { 
      name: "Facilities", 
      path: "/facilities", 
      icon: Factory, 
      color: "#FF1A24" 
    },
    { 
      name: "Products", 
      path: "/products-photos", 
      icon: Package, 
      color: "#0066FF",
      submenu: [
        { 
          name: "Aerospace & Defence", 
          path: "/products-photos?cat=aerospace",
          subitems: [
            { name: "Varunastra Grid Separator", path: "/products-photos?cat=aerospace" },
            { name: "Research & Weaponization", path: "/products-photos?cat=aerospace" }
          ]
        },
        { 
          name: "Automobile & OEM", 
          path: "/products-photos?cat=automobile",
          subitems: [
            { name: "TVSM Air Intake / Outlets", path: "/products-photos?cat=automobile" },
            { name: "Seals & Gaskets", path: "/products-photos?cat=automobile" },
            { name: "Vibration Dampers", path: "/products-photos?cat=automobile" }
          ]
        },
        { 
          name: "Mining", 
          path: "/products-photos?cat=mining",
          subitems: [
            { name: "Mill Liners (Shell Plate)", path: "/products-photos?cat=mining" },
            { name: "Technical Wear Pads", path: "/products-photos?cat=mining" }
          ]
        },
        { 
          name: "Other Industries", 
          path: "/products-photos?cat=other",
          subitems: [
            { name: "Impact Bars (UHMWPE)", path: "/products-photos?cat=other" },
            { name: "Arul Bond Adhesive", path: "/products-photos?cat=other" },
            { name: "Ceramic Pulley Lagging", path: "/products-photos?cat=other" }
          ]
        },
        { 
          name: "Innovations", 
          path: "/products-photos?cat=all",
          subitems: [
            { name: "Ceramic Lined Hoses", path: "/products-photos?cat=other" },
            { name: "High-Strength ADHESIVES", path: "/products-photos?cat=other" }
          ]
        }
      ]
    },
    { name: "R&D", path: "/rd", icon: Microscope, color: "#0066FF" },
    { 
      name: "Certifications", 
      path: "/quality", 
      icon: Award, 
      color: "#FF1A24"
    },
    { name: "Clients", path: "/clients", icon: Globe, color: "#0066FF" },
    { 
      name: "Connect", 
      path: "/connect", 
      icon: Phone, 
      color: "#FF1A24",
      submenu: [
        { name: "Contact Us", path: "/connect" },
        { name: "Careers", path: "/connect#careers" }
      ]
    },
  ];

  const isActive = (path: string) => {
    if (path === "/" && location.pathname === "/") return true;
    if (path !== "/" && location.pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <div className={cn(
      "min-h-screen flex flex-col selection:bg-[#00B4D8]/50",
      isHomePage ? "bg-white text-slate-800" : "bg-white text-slate-800"
    )}>
      {/* Light Premium Header */}
      <motion.header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 py-1 transition-all duration-500",
          isHomePage 
            ? "bg-[#0A192F] border-b-2 border-[#00B4D8] shadow-lg" 
            : "bg-[#1A1625] border-b border-white/10 shadow-2xl"
        )}
        style={{ 
          backgroundImage: isHomePage ? "none" : "radial-gradient(circle, rgba(255,255,255,0.05) 1px, transparent 1px)",
          backgroundSize: "24px 24px"
        }}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 100, damping: 20 }}
      >
        <nav className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <Link to="/" className="flex items-center group">
              <div className="p-1.5 transition-all duration-500">
                <img
                  src="/images/logo.png"
                  alt="Arul Polymers Logo"
                  className="h-10 md:h-14 w-auto object-contain transition-all duration-500 group-hover:scale-105"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = 'none';
                    const fallback = document.getElementById('logo-fallback');
                    if (fallback) fallback.style.display = 'flex';
                  }}
                />
              </div>
              <div id="logo-fallback" className="hidden items-center text-3xl font-bt-bold tracking-tighter">
                <span className="text-[#0066FF]">ARUL</span>
                <span className="text-[#FF1A24] ml-1">POLYMERS</span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-1 lg:gap-2">
               {navigation.map((item, idx) => {
                 const isRed = item.color === "#FF1A24";
                 const glowGradient = isRed 
                    ? "radial-gradient(circle, rgba(255,26,36,0.3) 0%, transparent 70%)"
                    : "radial-gradient(circle, rgba(0,102,255,0.3) 0%, transparent 70%)";
                 
                 return (
                  <div key={item.name} className="relative group/nav">
                    <Link
                      to={item.path}
                      className="block"
                    >
                      <motion.div
                        className="relative rounded-xl overflow-visible group/glow"
                        style={{ perspective: "600px" }}
                        whileHover="hover"
                        initial="initial"
                      >
                        {/* Glow Effect */}
                        <motion.div
                          className="absolute inset-0 z-0 pointer-events-none rounded-xl"
                          variants={{
                            initial: { opacity: 0, scale: 0.8 },
                            hover: { 
                              opacity: 1, 
                              scale: 1.5,
                              transition: { duration: 0.4 }
                            }
                          }}
                          style={{ background: glowGradient }}
                        />

                        {/* Front Face */}
                        <motion.div
                          className={cn(
                            "flex items-center gap-1.5 px-2 lg:px-4 py-1.5 relative z-10 transition-all duration-300 rounded-xl whitespace-nowrap",
                            isActive(item.path) ? "bg-slate-100/80" : ""
                          )}
                          variants={{
                            initial: { rotateX: 0, opacity: 1 },
                            hover: { rotateX: -90, opacity: 0 }
                          }}
                          transition={{ type: "spring", stiffness: 100, damping: 20 }}
                          style={{ 
                            transformStyle: "preserve-3d",
                            transformOrigin: "center bottom",
                            color: isHomePage 
                              ? (isActive(item.path) ? "#00B4D8" : "#FFFFFF")
                              : (isActive(item.path) ? item.color : "#94a3b8")
                          }}
                        >
                           <item.icon className="w-4 h-4" />
                           <span className="text-[9px] lg:text-[10.5px] font-bt-bold tracking-tighter uppercase">{item.name}</span>
                           {item.submenu && <ChevronDown className="w-3 h-3 ml-0.5 opacity-50" />}
                        </motion.div>

                        {/* Back Face (Hover State) */}
                        <motion.div
                          className="flex items-center gap-1.5 px-2 lg:px-4 py-1.5 absolute inset-0 z-10 rounded-xl whitespace-nowrap"
                          variants={{
                            initial: { rotateX: 90, opacity: 0 },
                            hover: { rotateX: 0, opacity: 1 }
                          }}
                          transition={{ type: "spring", stiffness: 100, damping: 20 }}
                          style={{ 
                            transformStyle: "preserve-3d",
                            transformOrigin: "center top",
                            rotateX: 90,
                            color: isHomePage ? "#00B4D8" : item.color
                          }}
                        >
                           <item.icon className="w-4 h-4" />
                           <span className="text-[9px] lg:text-[10.5px] font-bt-bold tracking-tighter uppercase">{item.name}</span>
                           {item.submenu && <ChevronDown className="w-3 h-3 ml-0.5" />}
                        </motion.div>
                      </motion.div>
                    </Link>

                    {/* Dropdown Menu */}
                    {item.submenu && (
                      <div className="absolute top-full left-0 mt-2 opacity-0 invisible group-hover/nav:opacity-100 group-hover/nav:visible transition-all duration-300 translate-y-2 group-hover/nav:translate-y-0 z-50">
                        <div className="bg-[#1A1625] border border-white/10 rounded-2xl shadow-2xl p-3 min-w-[220px] backdrop-blur-xl">
                           {item.submenu.map((sub: any) => (
                             <div key={sub.name} className="relative group/sub group-hover/nav:block">
                               <Link
                                 to={sub.path}
                                 className="flex items-center justify-between px-4 py-3 rounded-xl text-xs font-bt-bold text-slate-300 hover:text-[#0066FF] hover:bg-white/5 transition-all uppercase tracking-widest"
                               >
                                 <span className="flex items-center gap-2">
                                    <div className="w-1.5 h-1.5 rounded-full bg-slate-200 group-hover/sub:bg-[#E31E24] transition-colors" />
                                    {sub.name}
                                 </span>
                                 {sub.subitems && <ChevronDown className="w-3 h-3 opacity-40 rotate-[-90deg] group-hover/sub:rotate-0 transition-transform" />}
                               </Link>
                               
                               {sub.subitems && (
                                 <div className="absolute left-full top-[-10px] ml-1 opacity-0 invisible group-hover/sub:opacity-100 group-hover/sub:visible transition-all duration-300 translate-x-2 group-hover/sub:translate-x-0 z-[60]">
                                    <div className="bg-[#1A1625] border border-white/10 rounded-2xl shadow-2xl p-3 min-w-[260px] flex flex-col gap-1 backdrop-blur-xl">
                                       <div className="px-4 py-2 mb-1 border-b border-slate-50">
                                          <div className="text-[8px] font-bt-bold text-[#E31E24] uppercase tracking-[0.2em]">{sub.name} Specializations</div>
                                       </div>
                                       {sub.subitems.map((product: any) => (
                                         <Link
                                           key={product.name}
                                           to={product.path}
                                           className="px-4 py-2.5 rounded-lg text-[9px] font-bt-bold text-slate-400 hover:text-[#0066FF] hover:bg-white/5 transition-all uppercase tracking-tight flex items-center gap-2"
                                         >
                                           <div className="w-1 h-1 rounded-full bg-slate-200" />
                                           {product.name}
                                         </Link>
                                       ))}
                                    </div>
                                 </div>
                               )}
                             </div>
                           ))}
                        </div>
                      </div>
                    )}
                  </div>
                 );
               })}
            </div>
            <div className="hidden md:flex items-center gap-4 ml-4">
               <button
                  onClick={() => setEnquiryModalOpen(true)}
                  className={cn(
                    "font-bt-bold uppercase tracking-[0.2em] text-[11px] items-center gap-2 group transition-all duration-500 flex px-8 py-3 rounded-[5px] shadow-lg",
                    isHomePage 
                      ? "bg-[#00B4D8] text-[#0A192F] hover:bg-white" 
                      : "bg-[#00B4D8] text-[#0A192F] hover:bg-white"
                  )}
               >
                 Get Quote
               </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-3 rounded-full text-white hover:bg-white/10 transition-colors border border-white/10"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                className="md:hidden absolute top-full left-0 right-0 bg-[#1A1625] border-b border-white/10 shadow-2xl origin-top"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="p-4 space-y-1">
                  {navigation.map((item, index) => (
                    <div key={item.path}>
                      <Link
                        to={item.path}
                        onClick={() => !item.submenu && setMobileMenuOpen(false)}
                      >
                        <motion.div
                          initial={{ x: -20, opacity: 0 }}
                          animate={{ x: 0, opacity: 1 }}
                          transition={{ delay: index * 0.05 }}
                          className={cn(
                            "flex items-center justify-between py-4 px-5 rounded-2xl transition-all",
                            isActive(item.path)
                              ? "bg-[#0066FF]/20 text-[#0066FF] font-black shadow-sm"
                              : "text-slate-400 hover:bg-white/5 hover:text-[#0066FF]"
                          )}
                        >
                          <div className="flex items-center gap-4">
                            <div className={cn(
                              "w-8 h-8 rounded-lg flex items-center justify-center transition-colors",
                              isActive(item.path) ? "bg-[#0066FF] text-white" : "bg-white/10 text-slate-500"
                            )}>
                              <item.icon className="w-4 h-4" />
                            </div>
                            <span className="text-sm font-bold tracking-tight uppercase">{item.name}</span>
                          </div>
                        </motion.div>
                      </Link>
                      {item.submenu && (
                        <div className="ml-12 border-l border-slate-100 my-2">
                           {item.submenu.map((sub: any) => (
                             <div key={sub.name} className="py-2">
                               <Link 
                                  to={sub.path} 
                                  onClick={() => !sub.subitems && setMobileMenuOpen(false)}
                                  className="block py-3 px-5 text-[10px] font-bt-bold text-slate-400 hover:text-[#00B4D8] uppercase tracking-widest"
                               >
                                 {sub.name}
                               </Link>
                               {sub.subitems && (
                                 <div className="ml-6 border-l border-slate-100">
                                   {sub.subitems.map((product: any) => (
                                     <Link 
                                        key={product.name} 
                                        to={product.path} 
                                        onClick={() => setMobileMenuOpen(false)}
                                        className="block py-2 px-5 text-[8px] font-bt-bold text-slate-300 hover:text-[#E31E24] uppercase tracking-tight"
                                     >
                                        • {product.name}
                                     </Link>
                                   ))}
                                 </div>
                               )}
                             </div>
                           ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </nav>
      </motion.header>

      {/* Main Content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Floating Connectivity Tabs */}
      {/* LEFT: ENQUIRY */}
      <div className="fixed left-0 top-1/2 -translate-y-1/2 z-[100] group">
        <div 
          onClick={() => setEnquiryModalOpen(true)}
          className="bg-gradient-to-br from-[#FF1A24] to-[#0066FF] text-white flex flex-col items-center justify-center py-5 md:py-8 px-2 md:px-3 rounded-r-2xl shadow-xl transition-all duration-300 hover:pr-6 cursor-pointer border border-white/40 border-l-0"
          title="Online Enquiry"
        >
          <div className="flex flex-col items-center gap-2 md:gap-4">
            <Mail className="w-3 md:w-3.5 h-3 md:h-3.5" />
            <span className="[writing-mode:vertical-lr] rotate-180 font-bt-bold text-[7px] md:text-[9px] uppercase tracking-[0.4em] select-none">ENQUIRY</span>
          </div>
        </div>
      </div>

      {/* RIGHT: CONNECT (Premium Floating Socials) */}
      <FloatingSocials />

      {/* Connectivity Modals & Panels */}
      <AnimatePresence>
        {/* Connect Drawer - Left */}
        {connectPanelOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setConnectPanelOpen(false)}
              className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm z-[150]"
            />
            <motion.div 
              initial={{ x: "-100%" }} animate={{ x: 0 }} exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="fixed left-0 top-0 bottom-0 w-full max-w-sm bg-white z-[160] shadow-6xl p-12 overflow-y-auto"
            >
              <button 
                onClick={() => setConnectPanelOpen(false)}
                className="absolute top-8 right-8 p-3 rounded-full hover:bg-slate-100 transition-colors"
              >
                <X className="w-6 h-6 text-slate-400" />
              </button>
              
              <div className="space-y-12">
                <div>
                  <div className="text-[10px] font-black uppercase tracking-[0.3em] text-[#0066FF] mb-4">Get in Touch</div>
                  <h3 className="text-3xl font-bt-headline text-slate-900 uppercase tracking-tighter">Let's Connect</h3>
                  <div className="h-1 w-12 bg-[#FF1A24] mt-4" />
                </div>

                <div className="space-y-8">
                  <div className="p-6 rounded-3xl bg-slate-50 border border-slate-100 group transition-all hover:bg-white hover:shadow-xl hover:border-[#0066FF]/20">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-[#0066FF] shadow-sm"><Phone className="w-5 h-5" /></div>
                      <div className="text-[11px] font-black uppercase tracking-widest text-slate-400">Call Us</div>
                    </div>
                    <div className="space-y-2">
                       <a href="tel:+919994555845" className="block text-xl font-bt-bold text-slate-900 hover:text-[#0066FF] transition-colors">+91 99945 55845</a>
                       <a href="tel:+919600989533" className="block text-xl font-bt-bold text-slate-900 hover:text-[#0066FF] transition-colors">+91 96009 89533</a>
                    </div>
                  </div>

                  <div className="p-6 rounded-3xl bg-slate-50 border border-slate-100 group transition-all hover:bg-white hover:shadow-xl hover:border-[#FF1A24]/20">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-[#FF1A24] shadow-sm"><Mail className="w-5 h-5" /></div>
                      <div className="text-[11px] font-black uppercase tracking-widest text-slate-400">Email Us</div>
                    </div>
                    <div className="space-y-2">
                       <a href="mailto:bdh@arulpolymers.com" className="block text-sm font-bt-bold text-slate-900 hover:text-[#FF1A24] transition-colors">bdh@arulpolymers.com</a>
                       <a href="mailto:gm.marketing@arulpolymers.com" className="block text-sm font-bt-bold text-slate-900 hover:text-[#FF1A24] transition-colors">gm.marketing@arulpolymers.com</a>
                    </div>
                  </div>
                </div>

                <div className="pt-8 space-y-4">
                   <div className="text-[9px] font-black uppercase tracking-[0.4em] text-slate-300">Social Networks</div>
                   <div className="flex gap-4">
                      {[
                        { icon: <Facebook className="w-5 h-5" />, href: 'https://facebook.com/arulpolymers', color: 'hover:bg-[#0066FF]' },
                        { icon: <Linkedin className="w-5 h-5" />, href: 'https://linkedin.com/company/arulpolymers', color: 'hover:bg-[#0066FF]' },
                        { icon: <Twitter className="w-5 h-5" />, href: 'https://x.com/arulpolymers', color: 'hover:bg-slate-950' }
                      ].map((social, idx) => (
                        <a key={idx} href={social.href} target="_blank" className={`w-12 h-12 rounded-full border border-slate-200 flex items-center justify-center text-slate-400 transition-all hover:text-white hover:border-transparent ${social.color}`}>{social.icon}</a>
                      ))}
                   </div>
                </div>
              </div>
            </motion.div>
          </>
        )}

        {/* Enquiry Modal - Right/Center */}
        {enquiryModalOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setEnquiryModalOpen(false)}
              className="fixed inset-0 bg-slate-900/70 backdrop-blur-md z-[150]"
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-xl bg-white z-[160] shadow-7xl rounded-[3rem] p-12 overflow-hidden"
            >
              <button 
                onClick={() => setEnquiryModalOpen(false)}
                className="absolute top-8 right-8 p-3 rounded-full hover:bg-slate-100 transition-colors"
              >
                <X className="w-6 h-6 text-slate-400" />
              </button>

              <div className="mb-10">
                <div className="text-[10px] font-black uppercase tracking-[0.3em] text-[#0066FF] mb-3">Online Enquiry</div>
                <h3 className="text-3xl font-bt-headline text-slate-900 uppercase tracking-tighter">Business Request</h3>
              </div>

              <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); setEnquiryModalOpen(false); }}>
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[9px] font-black uppercase tracking-widest text-slate-400 ml-2">Full Name</label>
                    <input type="text" className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 focus:border-[#0066FF] outline-none transition-all placeholder:text-slate-300 text-sm" placeholder="John Doe" required />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[9px] font-black uppercase tracking-widest text-slate-400 ml-2">Contact Number</label>
                    <input type="tel" className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 focus:border-[#0066FF] outline-none transition-all placeholder:text-slate-300 text-sm" placeholder="+91 00000 00000" required />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[9px] font-black uppercase tracking-widest text-slate-400 ml-2">Company Name</label>
                    <input type="text" className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 focus:border-[#0066FF] outline-none transition-all placeholder:text-slate-300 text-sm" placeholder="Arul Group" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[9px] font-black uppercase tracking-widest text-slate-400 ml-2">Email Address</label>
                    <input type="email" className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 focus:border-[#0066FF] outline-none transition-all placeholder:text-slate-300 text-sm" placeholder="john@example.com" required />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[9px] font-black uppercase tracking-widest text-slate-400 ml-2">Your Message</label>
                  <textarea rows={4} className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 focus:border-[#0066FF] outline-none transition-all placeholder:text-slate-300 text-sm resize-none" placeholder="We are interested in rubber lining services..." required />
                </div>

                <button type="submit" className="w-full py-5 bg-[#0066FF] text-white rounded-2xl font-bt-bold uppercase tracking-[0.3em] text-xs hover:bg-[#FF1A24] hover:shadow-xl hover:shadow-[#FF1A24]/20 transition-all active:scale-[0.98]">
                  Submit Request
                </button>
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Footer */}
      <footer id="footer" className={cn(
        "pt-12 pb-12 overflow-hidden relative",
        isHomePage ? "bg-[#0A192F] text-white" : "bg-slate-900 text-white"
      )}>
        {/* Subtle Background Glow */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#0066FF]/25 blur-[100px] rounded-full pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#FF1A24]/20 blur-[100px] rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">

            {/* Column 1: Identity & Navigation */}
            <div className="space-y-8">
              <Link to="/" className="flex items-center gap-2">
                <div className="p-4 md:p-6 bg-white rounded-3xl shadow-2xl border border-slate-100/90 transition-transform hover:scale-105">
                  <img
                    src="/images/logo.png"
                    alt="Arul Polymers Logo"
                    className="h-32 w-auto object-contain"
                  />
                </div>
              </Link>
              <div className="space-y-3 pt-6">
                <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-[#0066FF]">Quick Links</h4>
                <ul className="grid grid-cols-2 gap-y-2 gap-x-4">
                  {navigation.map(n => (
                    <li key={n.name}>
                      <Link
                        to={n.path}
                        className="text-xs text-slate-500 hover:text-white transition-colors flex items-center gap-2 group uppercase tracking-widest"
                      >
                        <div className="w-1 h-1 rounded-full bg-slate-700 group-hover:bg-[#0066FF] transition-colors" />
                        {n.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Column 2: Locations */}
            <div className="space-y-8">
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-[#FF1A24]" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white mb-2">Head Office</h4>
                    <p className="text-xs text-slate-400 font-light leading-relaxed">
                      A – 6C, SIDCO Industrial Estate,<br />
                      Hosur - 635 126,<br />
                      Krishnagiri Dt., Tamil Nadu, India.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                    <Factory className="w-5 h-5 text-[#0066FF]" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white mb-2">Factory (Unit - 2)</h4>
                    <p className="text-xs text-slate-400 font-light leading-relaxed">
                      No.: 16/12A, Plot No.: 1 TO 5, Zuzuwadi,<br />
                      Hosur - 635 126,<br />
                      Krishnagiri Dt., Tamil Nadu, India.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Column 3: Contact Persons */}
            <div className="space-y-8">
              <div className="space-y-6">
                <h4 className="text-sm font-bold text-white flex items-center gap-2">
                  <Phone size={16} className="text-[#0066FF]" />
                  Contact Numbers
                </h4>
                <div className="space-y-4">
                  <div className="group">
                    <div className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-1 group-hover:text-[#0066FF] transition-colors">G. Raja</div>
                    <a href="tel:+919994555845" className="text-sm text-white font-medium hover:text-[#0066FF] transition-colors">+91 99945 55845</a>
                  </div>
                  <div className="group">
                    <div className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-1 group-hover:text-[#FF1A24] transition-colors">Muralikrishnan VRP</div>
                    <a href="tel:+919952411730" className="text-sm text-white font-medium hover:text-[#FF1A24] transition-colors">+91 99524 11730</a>
                  </div>
                </div>
              </div>
            </div>

            {/* Column 4: Electronics & Connect */}
            <div className="space-y-8">
              <div className="space-y-6">
                <h4 className="text-sm font-bold text-white flex items-center gap-2">
                  <Mail className="w-4 h-4 text-[#FF1A24]" />
                  Mail Us
                </h4>
                <div className="space-y-3">
                  <a href="mailto:bdh@arulpolymers.com" className="block text-xs text-slate-400 hover:text-white transition-colors truncate">bdh@arulpolymers.com</a>
                  <a href="mailto:gm.marketing@arulpolymers.com" className="block text-xs text-slate-400 hover:text-white transition-colors truncate">gm.marketing@arulpolymers.com</a>
                </div>
              </div>
              <div className="pt-4 flex gap-4">
                <a
                  href="https://www.facebook.com/profile.php?id=100069847757821#"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#0066FF] hover:scale-110 transition-all cursor-pointer"
                >
                  <span className="text-[10px] font-black">FB</span>
                </a>
                <a
                  href="https://x.com/ArulPolymers"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#FF1A24] hover:scale-110 transition-all cursor-pointer"
                >
                  <span className="text-[10px] font-black">X</span>
                </a>
                <a
                  href="https://www.linkedin.com/search/results/companies/?keywords=arul%20polymers&origin=SWITCH_SEARCH_VERTICAL"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#0066FF] hover:scale-110 transition-all cursor-pointer"
                >
                  <span className="text-[10px] font-black">IN</span>
                </a>
              </div>
            </div>

          </div>

          <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] font-black uppercase tracking-[0.3em] text-slate-600">
            <div>&copy; {new Date().getFullYear()} All rights reserved.</div>
            <div className="flex gap-10">
              <span className="hover:text-white cursor-pointer transition-colors">Privacy Policy</span>
              <span className="hover:text-white cursor-pointer transition-colors">Terms of Service</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}