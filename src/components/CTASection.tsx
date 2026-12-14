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
        <section className="py-32 relative overflow-hidden bg-[#020617]" id="employers">
            {/* Background Effects */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[140px]" />
                <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-blue-600/5 rounded-full blur-[100px]" />
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="relative overflow-hidden rounded-[48px] bg-white/[0.02] backdrop-blur-3xl p-8 lg:p-20 border border-white/5 shadow-[0_40px_100px_rgba(0,0,0,0.5)]"
                >
                    {/* Inner Glow */}
                    <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-primary/5 via-transparent to-blue-600/5 pointer-events-none" />

                    <div className="relative z-10 grid lg:grid-cols-2 gap-20 items-center">
                        {/* Content */}
                        <div className="space-y-10">
                            <div>
                                <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 rounded-full text-[10px] font-black uppercase tracking-widest text-[#39FF14] mb-6 border border-[#39FF14]/20">
                                    <Sparkles className="w-3 h-3" />
                                    Active Platform
                                </div>
                                <h2 className="text-4xl sm:text-6xl lg:text-7xl font-black text-white leading-[0.9] tracking-tighter mb-8 max-w-xl">
                                    AI-Powered <br /><span className="inline-block text-transparent bg-clip-text bg-gradient-to-r from-[#39FF14] via-[#0FF0FC] to-[#1F51FF] italic pr-8 -mr-6">Accelerated</span> Careers.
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
                            <div className="flex flex-col sm:flex-row gap-6">
                                <Button
                                    size="lg"
                                    className="h-18 px-10 bg-white text-black hover:bg-slate-100 font-black rounded-2xl shadow-2xl hover:scale-105 active:scale-95 transition-all text-lg group"
                                    onClick={() => navigate("/auth?mode=signup&role=user")}
                                >
                                    Get Started
                                    <ArrowRight className="w-5 h-5 ml-3 group-hover:translate-x-1 transition-transform" />
                                </Button>
                                <Button
                                    size="lg"
                                    variant="outline"
                                    className="h-18 px-10 border-white/10 bg-white/5 text-white hover:bg-white/10 font-black rounded-2xl backdrop-blur-3xl hover:scale-105 active:scale-95 transition-all text-lg"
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
