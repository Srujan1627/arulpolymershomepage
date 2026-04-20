import { motion } from "motion/react";
import { Mail, Phone, MapPin, Star, ExternalLink, Briefcase, Clock, ArrowRight, Zap, GraduationCap, Microscope, Rocket, Cpu, ShieldCheck } from "lucide-react";
import { Map, MapMarker, MarkerContent, MapControls } from "../ui/map";
import { Button } from "../ui/button";
import { FeatureCardGradient } from "../ui/feature-card-gradient";
import { Card } from "../ui/card";

export function Connect() {
    const fadeIn = {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: { duration: 0.8 }
    };

    const jobs = [
        { id: 1, title: "Senior Polymer Chemist", dept: "R&D Lab", type: "Full-Time", location: "Hosur, Tamil Nadu", experience: "5-8 Years" },
        { id: 2, title: "Operations Manager", dept: "Manufacturing", type: "Full-Time", location: "Hosur, Tamil Nadu", experience: "10+ Years" },
        { id: 3, title: "Quality Control Lead", dept: "Quality Assurance", type: "Full-Time", location: "Hosur, Tamil Nadu", experience: "3-5 Years" },
        { id: 4, title: "Aerospace Design Engineer", dept: "Defense Studio", type: "Full-Time", location: "Hosur, Tamil Nadu", experience: "2-4 Years" },
    ];

  return (
    <div className="bg-slate-50 text-slate-900 min-h-screen pt-16 md:pt-20 pb-24 font-bt-regular overflow-x-hidden selection:bg-red-50 selection:text-[#E31E24]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Hero Header */}
        <motion.div
           {...fadeIn}
          className="max-w-4xl mx-auto text-center mb-16"
        >
          <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-white border border-slate-100 text-[#FF1A24] text-[10px] font-bt-bold uppercase tracking-[0.4em] mb-8 shadow-xl">
            <Zap className="w-3 h-3 text-[#0066FF]" /> Let's Connect
          </div>
          <h1 className="text-4xl md:text-7xl font-bt-headline tracking-tighter mb-6 uppercase leading-[1.05]">
            <span className="bg-gradient-to-r from-[#FF1A24] via-[#2D4589] to-[#0066FF] bg-clip-text text-transparent">
              Bridging Expertise, <br /> Building Confidence.
            </span>
          </h1>
          <p className="text-sm md:text-lg text-slate-500 font-mont-regular leading-relaxed max-w-2xl mx-auto border-l-2 border-slate-100 pl-8 text-left">
            Whether you're looking for engineering solutions or looking to join our elite team, Arul Polymers is where industrial performance meets technical mastery.
          </p>
        </motion.div>

        {/* Dual Focus Section: Contact Form & Map */}
        <div className="grid lg:grid-cols-2 gap-10 md:gap-16 mb-40">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-12"
          >
            {[
              {
                icon: MapPin,
                title: "Arul Polymers Pvt. Ltd.",
                text: "Dt, Unit - I, A6, SIDCO Industrial Estate, Sipcot Ph. I, Hosur, Tamil Nadu 635126, India",
                link: "https://www.google.com/maps/dir//Arul+Polymers+Pvt.+Ltd.,+Dt,+Unit+-+I,+A6,+SIDCO+Industrial+Estate,+Sipcot+Ph.+I,+Hosur,+Tamil+Nadu+635126,+India/@12.7533611,77.8080556,13z/data=!4m8!4m7!1m0!1m5!1m1!1s0x3bae713f8c8e1e75:0x8797f766e4092b7!2m2!1d77.85!2d12.7552778?entry=ttu"
              },
              { icon: Phone, title: "Muralikrishnan VRP", text: "+91 99524 11730" },
              { icon: Mail, title: "Enterprise Sales", text: "arulpolymers@gmail.com" },
            ].map((contact, i) => (
              <div key={i} className="flex gap-6 group">
                <div className="w-16 h-16 rounded-2xl bg-white border border-slate-200 shadow-xl flex items-center justify-center shrink-0 group-hover:border-[#0066FF]/30 transition-colors">
                  <contact.icon className="w-6 h-6 text-[#0066FF]" />
                </div>
                <div>
                  <h3 className="text-xl font-bt-bold mb-1 text-slate-800 uppercase tracking-tight">{contact.title}</h3>
                  <p className="text-slate-500 font-mont-regular text-sm max-w-sm mb-2">{contact.text}</p>
                  {contact.link && (
                    <div className="flex flex-col gap-2">
                       <a
                        href={contact.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[10px] font-bt-bold text-[#0066FF] uppercase tracking-[0.3em] hover:text-[#E31E24] flex items-center gap-2 transition-all"
                      >
                        Navigate on Maps <ArrowRight className="w-3 h-3" />
                      </a>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="bg-white border border-slate-200 shadow-xl shadow-slate-200/80 rounded-[3.5rem] p-10 relative overflow-hidden"
          >
             <div className="absolute top-0 right-0 w-32 h-32 bg-[#0066FF]/35 blur-3xl rounded-full" />
            <h2 className="text-2xl font-bt-headline text-slate-900 mb-8 uppercase tracking-tighter">Send Your Query</h2>
            <form className="space-y-5">
              <div className="grid md:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label className="text-[9px] font-bt-bold uppercase tracking-[0.3em] text-slate-400 ml-2">Name</label>
                  <input type="text" placeholder="John Doe" className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-5 py-4 outline-none focus:border-[#0066FF] transition-all text-sm shadow-inner" />
                </div>
                <div className="space-y-2">
                  <label className="text-[9px] font-bt-bold uppercase tracking-[0.3em] text-slate-400 ml-2">Email</label>
                  <input type="email" placeholder="john@example.com" className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-5 py-4 outline-none focus:border-[#0066FF] transition-all text-sm shadow-inner" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[9px] font-bt-bold uppercase tracking-[0.3em] text-slate-400 ml-2">Message</label>
                <textarea rows={4} placeholder="How can we help you?" className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-5 py-4 outline-none focus:border-[#0066FF] transition-all text-sm shadow-inner resize-none" />
              </div>
              <button className="w-full bg-[#0066FF] text-white font-bt-bold uppercase tracking-[0.4em] text-[10px] py-5 rounded-2xl hover:bg-[#FF1A24] transition-all duration-300 shadow-lg shadow-[#0066FF]/45 hover:shadow-xl hover:shadow-[#DF1E24]/60 active:scale-[0.98]">
                Send Message
              </button>
            </form>
          </motion.div>
        </div>

        {/* Map Visualization */}
        <motion.div {...fadeIn} className="mb-40">
             <div className="bg-white border border-slate-200 shadow-2xl rounded-[4rem] overflow-hidden">
                <div className="grid grid-cols-1 lg:grid-cols-3">
                    <div className="lg:col-span-2 h-[450px] relative">
                        <Map center={[77.8546, 12.7554]} zoom={15}>
                            <MapControls showZoom showLocate position="top-right" />
                            <MapMarker longitude={77.8546} latitude={12.7554}>
                                <MarkerContent>
                                    <div className="w-8 h-8 bg-white border-2 border-[#FF1A24] rounded-full flex items-center justify-center shadow-lg">
                                        <div className="w-2.5 h-2.5 bg-[#FF1A24] rounded-full animate-pulse" />
                                    </div>
                                </MarkerContent>
                            </MapMarker>
                        </Map>
                    </div>
                    <div className="p-12 flex flex-col justify-center bg-slate-100/80">
                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-slate-100 text-[#FF1A24] text-[8px] font-bt-bold uppercase tracking-[0.3em] mb-8 w-fit">
                            <Star className="w-3 h-3 fill-current" /> HQ Location
                        </div>
                        <h3 className="text-3xl font-bt-headline text-slate-900 mb-6 uppercase tracking-tighter">Visit Us</h3>
                        <p className="text-sm text-slate-500 font-mont-medium leading-relaxed mb-10 border-l-2 border-slate-200 pl-6">
                            A6, SIDCO Industrial Estate, <br />
                            Sipcot Ph. I, Hosur, <br />
                            Tamil Nadu 635126, India
                        </p>
                        <Button asChild className="h-16 rounded-2xl font-bt-bold uppercase tracking-widest text-[10px] shadow-xl">
                            <a href="https://www.google.com/maps/place/Arul+Polymers+Pvt.+Ltd./@12.7653739,77.7871628,15.27z/data=!4m6!3m5!1s0x3bae71a78be8f947:0xb0d1547dbe3f20a6!8m2!3d12.7639543!4d77.7913672!16s%2Fg%2F11b5plrxrx!5m1!1e1?hl=en-GB&entry=ttu&g_ep=EgoyMDI2MDQwOC4wIKXMDSoASAFQAw%3D%3D" target="_blank" rel="noopener noreferrer">Direction on Google Maps <ExternalLink className="w-4 h-4 ml-2" /></a>
                        </Button>
                    </div>
                </div>
             </div>
        </motion.div>

        {/* CAREER INTEGRATION - Shifted from separate page */}
        <div id="careers" className="pt-24 border-t border-slate-200">
            <motion.div {...fadeIn} className="text-center mb-24">
                <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-[#0066FF]/35 border border-[#0066FF]/95 text-[#0066FF] text-[10px] font-bt-bold uppercase tracking-[0.4em] mb-8 shadow-xl">
                    <Briefcase className="w-3 h-3 text-[#E31E24]" /> Careers & Future
                </div>
                <h2 className="text-3xl md:text-6xl font-bt-headline text-black uppercase tracking-tighter leading-none mb-8">Design the <br /> <span className="text-[#E31E24]">Future of Polymers</span></h2>
                <p className="text-[13px] text-slate-400 font-mont-medium max-w-2xl mx-auto">
                    We're seeking technical masters and engineering visionaries to join our Tier-1 approved manufacturing ecosystem.
                </p>
            </motion.div>

            {/* Career Cards: Residency & Internships */}
            <div className="grid lg:grid-cols-2 gap-8 mb-32">
                 <Card variant="plus" className="rounded-[3.5rem] overflow-hidden border-slate-100 shadow-2xl relative min-h-[500px] flex flex-col group bg-white">
                        <div className="flex-1 p-12 relative z-20 flex flex-col justify-between">
                            <div>
                                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-50 border border-slate-100 text-[#0066FF] text-[8px] font-bt-bold uppercase tracking-[0.4em] mb-10 transition-all group-hover:bg-[#0066FF] group-hover:text-white">
                                    <Star className="w-2.5 h-2.5 fill-current" /> Elite Program
                                </div>
                                <h2 className="text-4xl font-bt-headline text-black uppercase tracking-tight leading-[0.85] mb-6">
                                    Young <span className="text-[#0066FF]">Engineers</span> <br />
                                    <span className="text-[#E31E24]">Mastery</span>
                                </h2>
                                <p className="text-[12px] text-slate-500 font-mont-medium leading-relaxed mb-8 max-w-[300px]">
                                    The definitive 12-month engineering residency. Master polymers in our Tier-1 approved testing ecosystem.
                                </p>
                            </div>

                            <div className="space-y-8 pt-8 border-t border-slate-100 flex-1">
                                <div className="flex items-center justify-between">
                                    <span className="text-[9px] font-bt-bold text-slate-400 uppercase tracking-widest">Lab Immersion</span>
                                    <span className="text-3xl font-bt-headline text-[#0066FF]">100%</span>
                                </div>
                                <div className="w-full h-1.5 bg-slate-50 rounded-full overflow-hidden">
                                    <motion.div initial={{ width: 0 }} whileInView={{ width: "100%" }} className="h-full bg-[#0066FF]" />
                                </div>
                            </div>
                        </div>
                    </Card>

                    <Card variant="plus" className="rounded-[3.5rem] border border-slate-100 flex flex-col justify-between relative overflow-hidden group shadow-2xl min-h-[500px] bg-white">
                         <div className="p-12 relative z-10 flex-1 flex flex-col justify-between">
                            <div>
                                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-50 border border-slate-100 text-[#E31E24] text-[8px] font-bt-bold uppercase tracking-[0.4em] mb-12 shadow-xl w-fit group-hover:bg-[#E31E24] group-hover:text-white transition-all">
                                    <Microscope className="w-3 h-3" /> Technical Residency
                                </div>
                                <h2 className="text-5xl font-bt-headline text-black uppercase tracking-tight leading-[0.8] mb-8">Internships <br /> <span className="text-slate-200">Starting Now.</span></h2>
                                <p className="text-[13px] text-slate-500 font-mont-medium leading-relaxed mb-10 max-w-[280px] border-l-2 border-slate-100 pl-6">
                                    Get hands-on with Mooney Viscometers and Rheometers. Master pure polymer science in an elite ecosystem.
                                </p>
                            </div>

                            <button className="h-20 px-10 bg-black text-white rounded-3xl text-[10px] font-bt-bold uppercase tracking-[0.4em] hover:bg-[#E31E24] transition-all shadow-xl">
                                Enquire Now &rarr;
                            </button>
                        </div>
                    </Card>
            </div>

            {/* Open Positions */}
            <div className="grid gap-6">
                <h3 className="text-2xl font-bt-headline uppercase tracking-tight mb-8">Open <span className="text-[#0066FF]">Positions</span></h3>
                {jobs.map((job) => (
                    <Card
                        key={job.id}
                        variant="corners"
                        className="bg-white rounded-[3rem] border border-slate-100 shadow-sm flex flex-col md:flex-row justify-between items-center gap-8 p-10 hover:shadow-xl transition-all"
                    >
                        <div className="space-y-4 text-center md:text-left">
                            <div className="inline-block px-4 py-1.5 rounded-full bg-slate-50 text-[#0066FF] text-[9px] font-bt-bold uppercase tracking-widest">{job.dept}</div>
                            <h3 className="text-3xl font-bt-headline text-black uppercase tracking-tight leading-none">{job.title}</h3>
                            <div className="flex flex-wrap justify-center md:justify-start gap-8">
                                <div className="flex items-center gap-2 text-[10px] text-slate-400 font-bt-bold uppercase tracking-widest"><Clock className="w-3 h-3" /> {job.type}</div>
                                <div className="flex items-center gap-2 text-[10px] text-black font-bt-bold uppercase tracking-widest border-l border-[#E31E24] pl-4">EXP: {job.experience}</div>
                            </div>
                        </div>
                        <button className="px-10 py-5 rounded-2xl bg-slate-900 text-white text-[9px] font-bt-bold uppercase tracking-widest hover:bg-[#E31E24] transition-all">Apply Now</button>
                    </Card>
                ))}
            </div>

            {/* Email Hook */}
            <motion.div {...fadeIn} className="mt-32 p-16 rounded-[4rem] bg-[#0066FF] text-white text-center relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 blur-[100px] rounded-full" />
                <h3 className="text-4xl font-bt-headline uppercase tracking-tighter mb-8">Send Your Resume</h3>
                <p className="text-[12px] font-bt-bold uppercase tracking-[0.4em] mb-4 opacity-95">to building technical excellence</p>
                <a href="mailto:hr@arulpolymers.com" className="text-2xl md:text-4xl font-bt-headline text-white border-b-2 border-white/95 pb-2 hover:border-white transition-all">hr@arulpolymers.com</a>
            </motion.div>
        </div>

      </div>
    </div>
  );
}
