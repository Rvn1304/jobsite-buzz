import React from 'react';
import { 
    UserPlus, 
    Search, 
    CheckCircle2, 
    ArrowRight,
    Sparkles,
    ShieldCheck,
    Briefcase,
    Clock,
    Code,
    Zap,
    Cpu,
    Network
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import EditorialCollage from "./EditorialCollage";

const HowItWorks = () => {
  const steps = [
    {
      title: "Neural Onboarding",
      description: "Initialize your career parameters in 120 seconds. Targeted for the 1% talent pool.",
      icon: UserPlus,
      color: "from-[#39FF14] to-blue-600",
      delay: 0.1
    },
    {
      title: "Quantum Matching",
      description: "Our AI agents scan top-tier nodes to find your highest-yield career intersections.",
      icon: Search,
      color: "from-blue-500 to-indigo-600",
      delay: 0.2
    },
    {
      title: "Direct Protocol",
      description: "Bypass the static. Get introduced directly to verified recruiter nodes.",
      icon: CheckCircle2,
      color: "from-purple-500 to-rose-600",
      delay: 0.3
    },
  ];

  return (
    <section className="py-24 relative overflow-hidden" id="how-it-works">
      <div className="container px-6 mx-auto relative z-10">
        <div className="flex flex-col items-center text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-cyan-400/10 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] text-cyan-300 border border-cyan-400/30">
                <Cpu className="w-3 h-3" />
                Work Process
            </div>
            <h2 className="text-4xl md:text-6xl font-black text-white leading-[1.02] tracking-tight mb-4 max-w-4xl mx-auto">
              Accelerated <span className="text-cyan-400 text-neon-cyan italic">Hiring</span> Pipeline.
            </h2>
            <p className="text-base sm:text-lg text-slate-300 max-w-2xl font-medium leading-relaxed mx-auto">
              Three streamlined glassmorphic phases from profile indexing to direct recruiter connection.
            </p>
          </motion.div>
        </div>

        {/* Horizontal 01 - 02 - 03 Timeline */}
        <div className="relative grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          <div className="hidden md:block absolute top-10 left-[16%] right-[16%] h-[2px] bg-gradient-to-r from-cyan-400/20 via-cyan-400/60 to-cyan-400/20 z-0" />
          {steps.map((step, index) => (
            <motion.div 
              key={index} 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: step.delay }}
              viewport={{ once: true }}
              className="group glass-card rounded-[28px] p-8 relative z-10 flex flex-col items-center text-center"
            >
              <div className="w-16 h-16 rounded-2xl bg-[#04111E] border border-cyan-400/40 flex items-center justify-center text-cyan-300 shadow-[0_0_24px_rgba(34,211,238,0.2)] group-hover:scale-110 transition-transform duration-300 mb-6 font-mono font-black text-lg">
                0{index + 1}
              </div>
              
              <h3 className="text-xl font-black text-white mb-3 tracking-tight flex items-center gap-2">
                <step.icon className="w-5 h-5 text-cyan-400" />
                {step.title}
              </h3>
              <p className="text-slate-300 font-medium leading-relaxed text-sm">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Feature Cards Section */}
        <motion.div 
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="p-8 md:p-14 rounded-[36px] glass-panel relative overflow-hidden group"
        >
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#39FF14]/5 rounded-full blur-[140px] -mr-48 -mt-48 transition-transform duration-1000 group-hover:scale-125" />
            
            <div className="flex flex-col lg:flex-row items-center gap-24 relative z-10">
                <div className="lg:w-1/2 space-y-12">
                    <div className="space-y-6">
                        <div className="flex items-center gap-3">
                            <div className="p-3 bg-primary/10 rounded-2xl border border-primary/20">
                                <Sparkles className="w-6 h-6 text-primary" />
                            </div>
                            <span className="font-black tracking-[0.3em] uppercase text-[10px] text-primary">System Integrity</span>
                        </div>
                        <h3 className="text-4xl md:text-6xl font-black text-white leading-[0.9] tracking-tighter">
                            Secure <span className="text-slate-500">Talent</span> <br />
                            Indexing.
                        </h3>
                    </div>

                    <ul className="space-y-8">
                        {[
                            { icon: ShieldCheck, text: "Verified Recruiter Cryptography", color: "text-emerald-400" },
                            { icon: Briefcase, text: "High-Yield Engineering Nodes", color: "text-blue-400" },
                            { icon: Network, text: "Direct Neural Introductions", color: "text-purple-400" }
                        ].map((item, i) => (
                            <li key={i} className="flex items-center gap-6 group/item">
                                <div className="p-3 rounded-2xl bg-white/5 border border-white/5 group-hover/item:border-primary/30 transition-all">
                                    <item.icon className="w-6 h-6 text-primary" />
                                </div>
                                <span className="text-xl font-black text-slate-100 tracking-tight">{item.text}</span>
                            </li>
                        ))}
                    </ul>

                    <Button asChild size="lg" className="h-20 px-12 bg-white text-black hover:bg-slate-100 font-black rounded-[24px] shadow-2xl hover:scale-105 active:scale-95 transition-all text-xl group relative overflow-hidden">
                        <Link to="/auth?mode=signup">
                            Apply for Access 
                            <ArrowRight className="ml-4 w-6 h-6 group-hover:translate-x-2 transition-transform" />
                        </Link>
                    </Button>
                </div>
                
                <div className="lg:w-1/2 w-full">
                    <EditorialCollage />
                </div>
            </div>
        </motion.div>
      </div>

      {/* Grain Overlay */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] pointer-events-none" />
    </section>
  );
};

export default HowItWorks;
