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
    <section className="py-32 relative overflow-hidden bg-[#020617]" id="how-it-works">
      {/* Decorative Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[10%] right-[-5%] w-[600px] h-[600px] bg-primary/5 rounded-full blur-[140px]" />
        <div className="absolute bottom-[10%] left-[-5%] w-[600px] h-[600px] bg-blue-600/5 rounded-full blur-[140px]" />
      </div>
      
      <div className="container px-6 mx-auto relative z-10">
        <div className="flex flex-col items-center text-center mb-28">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 rounded-full text-[10px] font-black uppercase tracking-widest text-[#39FF14] border border-[#39FF14]/20">
                <Cpu className="w-3 h-3" />
                The Protocol
            </div>
            <h2 className="text-4xl md:text-7xl font-black text-white leading-[0.9] tracking-tighter mb-8 max-w-4xl mx-auto">
              Accelerated <span className="inline-block text-transparent bg-clip-text bg-gradient-to-r from-[#39FF14] via-[#0FF0FC] to-[#1F51FF] italic pr-8 -mr-6">Trajectory</span> Optimization.
            </h2>
            <p className="text-xl text-slate-400 max-w-2xl font-medium leading-relaxed mx-auto">
              Stop job hunting. Start upgrading. We've optimized the hiring journey into three high-fidelity phases.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-20 mb-40">
          {steps.map((step, index) => (
            <motion.div 
              key={index} 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: step.delay }}
              viewport={{ once: true }}
              className="group relative"
            >
              {/* Connector (Desktop) */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-12 left-[80%] w-[40%] h-px bg-gradient-to-r from-white/10 to-transparent z-0" />
              )}
              
              <div className="relative z-10 flex flex-col items-center md:items-start text-center md:text-left">
                <div className={`w-24 h-24 rounded-[32px] bg-gradient-to-br ${step.color} p-6 flex items-center justify-center text-white shadow-2xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 mb-10`}>
                  <step.icon className="w-full h-full" />
                </div>
                
                <h3 className="text-3xl font-black text-white mb-4 tracking-tighter flex items-center gap-4">
                  <span className="text-white/10 text-4xl italic font-black">0{index + 1}</span>
                  {step.title}
                </h3>
                <p className="text-slate-400 font-bold leading-relaxed mb-8 text-lg">
                  {step.description}
                </p>
                
                <div className="flex items-center gap-2 text-[#39FF14] font-black text-[10px] uppercase tracking-[0.3em] opacity-0 group-hover:opacity-100 transition-all transform translate-y-4 group-hover:translate-y-0">
                  Initialize Link <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Feature Cards Section */}
        <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="p-12 md:p-24 rounded-[64px] bg-white/[0.02] backdrop-blur-3xl border border-white/5 relative overflow-hidden shadow-[0_40px_100px_rgba(0,0,0,0.5)] group"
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
                    <div className="aspect-square rounded-[64px] bg-gradient-to-br from-white/[0.05] to-transparent border border-white/10 p-4 relative group">
                        <div className="w-full h-full bg-[#030816] rounded-[52px] relative overflow-hidden flex items-center justify-center border border-white/5 shadow-inner">
                            {/* Animated Gradients */}
                            <div className="absolute inset-0 bg-gradient-to-tr from-[#39FF14]/10 via-transparent to-blue-600/10 animate-pulse" />
                            
                            <div className="text-center p-12 relative z-10 scale-125 transition-transform duration-1000 group-hover:scale-150">
                                <div className="relative mb-12">
                                    <Zap className="w-24 h-24 text-primary mx-auto opacity-50 relative z-10" />
                                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-primary/20 rounded-full blur-2xl animate-pulse" />
                                </div>
                                <div className="space-y-4">
                                    <div className="h-2.5 w-40 bg-white/10 rounded-full mx-auto" />
                                    <div className="h-2.5 w-60 bg-primary/20 rounded-full mx-auto" />
                                    <div className="h-2.5 w-32 bg-white/10 rounded-full mx-auto" />
                                </div>
                            </div>

                            {/* Circuit Pattern Overlay */}
                            <div className="absolute inset-0 opacity-[0.05] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/circuit-board.png')] select-none" />
                        </div>
                    </div>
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
