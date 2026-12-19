import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, Zap, Shield, Sparkles } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const CTASection = () => {
    const navigate = useNavigate();

    const benefits = [
        "Free Account Sign Up",
        "130k+ Verified Job Openings",
        "AI Matching Technology",
        "Secure Direct Application",
    ];

    return (
        <section className="py-24 relative overflow-hidden" id="employers">
            <div className="container mx-auto px-6 relative z-10">
                <motion.div 
                    initial={{ opacity: 0, scale: 0.96 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.7 }}
                    viewport={{ once: true }}
                    className="relative overflow-hidden rounded-[36px] glass-panel p-8 lg:p-16"
                >
                    {/* Inner Glow */}
                    <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-primary/5 via-transparent to-blue-600/5 pointer-events-none" />

                    <div className="relative z-10 grid lg:grid-cols-2 gap-20 items-center">
                        {/* Content */}
                        <div className="space-y-10">
                            <div>
                                <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-cyan-400/10 rounded-full text-[10px] font-bold uppercase tracking-widest text-cyan-300 mb-5 border border-cyan-400/30">
                                    <Sparkles className="w-3 h-3" />
                                    Ready to Collaborate
                                </div>
                                <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-[1.02] tracking-tight mb-6 max-w-xl">
                                    AI-Powered <br /><span className="text-cyan-400 text-neon-cyan italic">Accelerated</span> Careers.
                                </h2>
                                <p className="text-xl text-slate-400 font-medium leading-relaxed max-w-lg">
                                    Join the next evolution of career growth. Our AI engine matches your skills with opportunities in seconds.
                                </p>
                            </div>

                            {/* Benefits */}
                            <div className="grid sm:grid-cols-2 gap-6">
                                {benefits.map((benefit, i) => (
                                    <div key={benefit} className="flex items-center gap-4 group">
                                        <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center border border-white/5 group-hover:border-[#39FF14]/30 transition-all">
                                            <CheckCircle2 className="w-4 h-4 text-[#39FF14]" />
                                        </div>
                                        <span className="font-bold text-sm text-slate-300 tracking-tight">{benefit}</span>
                                    </div>
                                ))}
                            </div>

                            {/* CTA Buttons */}
                            <div className="flex flex-col sm:flex-row gap-4">
                                <Button
                                    size="lg"
                                    className="h-14 px-8 bg-cyan-400 hover:bg-cyan-300 text-[#030912] font-black rounded-xl shadow-[0_0_25px_rgba(34,211,238,0.35)] hover:scale-105 active:scale-95 transition-all text-sm uppercase tracking-wider group"
                                    onClick={() => navigate("/auth?mode=signup&role=user")}
                                >
                                    Get Started
                                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                                </Button>
                                <Button
                                    size="lg"
                                    variant="outline"
                                    className="h-14 px-8 glass-btn-cyan text-cyan-200 font-bold rounded-xl hover:scale-105 active:scale-95 transition-all text-sm uppercase tracking-wider"
                                    onClick={() => navigate("/auth?mode=signup&role=recruiter")}
                                >
                                    Login as Recruiter
                                </Button>
                            </div>
                        </div>

                        {/* Visual Node Element */}
                        <div className="hidden lg:flex justify-center relative">
                            <div className="relative group">
                                {/* Floating Metrics */}
                                <motion.div 
                                    animate={{ y: [0, -20, 0] }}
                                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                                    className="absolute -top-16 -left-16 p-8 rounded-[32px] bg-white/[0.05] backdrop-blur-2xl border border-white/10 shadow-2xl z-20"
                                >
                                    <div className="text-4xl font-black text-white tracking-tighter">130K+</div>
                                    <div className="text-[9px] font-black text-[#39FF14] uppercase tracking-[0.3em] mt-1">Global Jobs</div>
                                </motion.div>
                                
                                <motion.div 
                                    animate={{ y: [0, 20, 0] }}
                                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                                    className="absolute -bottom-12 -right-12 p-8 rounded-[32px] bg-white/[0.05] backdrop-blur-2xl border border-white/10 shadow-2xl z-20"
                                >
                                    <div className="text-4xl font-black text-white tracking-tighter">98%</div>
                                    <div className="text-[9px] font-black text-blue-400 uppercase tracking-[0.3em] mt-1">Success Rate</div>
                                </motion.div>

                                {/* Main Geometric Core */}
                                <div className="w-[400px] h-[500px] rounded-[48px] bg-gradient-to-br from-white/[0.05] to-transparent backdrop-blur-3xl border border-white/10 p-10 flex flex-col justify-between shadow-2xl relative overflow-hidden group">
                                    <div className="absolute inset-0 bg-gradient-to-t from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
                                    
                                    <div className="relative z-10">
                                        <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-[#39FF14] to-blue-600 mb-8 shadow-2xl shadow-primary/20 flex items-center justify-center">
                                            <Zap className="w-10 h-10 text-white fill-white" />
                                        </div>
                                        <div className="space-y-4">
                                            <div className="h-6 w-48 rounded-full bg-white/10" />
                                            <div className="h-3 w-32 rounded-full bg-white/5" />
                                        </div>
                                    </div>

                                    <div className="relative z-10 space-y-4">
                                        <div className="h-2 w-full rounded-full bg-white/5" />
                                        <div className="h-2 w-3/4 rounded-full bg-white/5" />
                                        <div className="h-2 w-1/2 rounded-full bg-white/5" />
                                    </div>

                                    <div className="relative z-10 h-16 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-center group-hover:bg-white/10 transition-all">
                                        <div className="h-1.5 w-32 rounded-full bg-[#39FF14] shadow-[0_0_20px_rgba(57,255,20,0.5)]" />
                                    </div>
                                    
                                    {/* Neural Path Overlay */}
                                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] border border-white/5 rounded-full rotate-45 pointer-events-none opacity-20" />
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default CTASection;
