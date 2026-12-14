import React from 'react';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { 
    Briefcase, 
    Users, 
    Zap, 
    ShieldCheck, 
    ArrowRight, 
    CheckCircle2,
    Globe,
    Building2,
    BarChart3,
    Sparkles,
    Cpu,
    Network,
    Lock
} from 'lucide-react';
import { motion } from "framer-motion";
import Card3D from "@/components/Card3D";

import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';

export const RecruiterLanding = () => {
    const navigate = useNavigate();
    const { user, isRecruiter } = useAuth();
    
    const handlePostJob = () => {
        if (user && isRecruiter) {
            navigate('/recruiter-dashboard/post');
        } else {
            navigate('/recruiter/login');
        }
    };
    return (
        <div className="relative min-h-screen bg-[#020617] text-white overflow-hidden pb-40">
            {/* Immersive Background Nodes */}
            <div className="absolute inset-0 z-0">
                <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(57, 255, 20,0.1),transparent_70%)] opacity-30" />
                <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-[#39FF14]/5 rounded-full blur-[120px] animate-pulse" />
                <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-blue-600/5 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '2s' }} />
                
                {/* Simulated Neural Network Lines */}
                <svg className="absolute inset-0 w-full h-full opacity-[0.03]" xmlns="http://www.w3.org/2000/svg">
                    <pattern id="grid" width="100" height="100" patternUnits="userSpaceOnUse">
                        <path d="M 100 0 L 0 0 0 100" fill="none" stroke="white" strokeWidth="0.5" />
                    </pattern>
                    <rect width="100%" height="100%" fill="url(#grid)" />
                </svg>
            </div>

            {/* Content Container */}
            <div className="relative z-10 container mx-auto px-6 pt-32 lg:pt-56">
                <div className="max-w-5xl mx-auto text-center space-y-12">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <Badge variant="outline" className="px-6 py-2 border-[#39FF14]/30 bg-[#39FF14]/10 text-[#39FF14] font-black tracking-[0.4em] uppercase text-[10px] rounded-full mb-8">
                            <Cpu className="w-3 h-3 mr-2 inline-block animate-pulse" />
                            Premium Recruiter Portal
                        </Badge>
                        
                        <h1 className="text-5xl lg:text-8xl font-black tracking-tighter leading-[0.85] mb-10">
                            Index India's <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#39FF14] via-emerald-400 to-blue-400 italic">Elite 1% Engineers.</span>
                        </h1>

                        <p className="text-2xl text-slate-400 font-medium max-w-3xl mx-auto leading-relaxed mb-16">
                            Post your jobs and find the best talent. Access over <span className="text-white font-black">200K+ verified candidates</span> across the global tech stack.
                        </p>

                        <div className="flex flex-col sm:flex-row items-center justify-center gap-8 pt-8">
                        <Button 
                            onClick={handlePostJob}
                            className="h-20 px-12 bg-white text-black hover:bg-slate-100 font-black rounded-[24px] shadow-[0_20px_50px_rgba(255,255,255,0.1)] text-xl group transition-all hover:scale-105 active:scale-95"
                        >
                            Post First Role
                            <ArrowRight className="ml-4 h-6 w-6 group-hover:translate-x-2 transition-transform" />
                        </Button>
                            <Button 
                                variant="outline"
                                className="h-20 px-12 border-white/10 bg-white/5 hover:bg-white/10 text-white font-black rounded-[24px] text-xl transition-all hover:scale-105 active:scale-95 backdrop-blur-3xl"
                            >
                                Learn More
                            </Button>
                        </div>
                    </motion.div>

                    <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1, duration: 1 }}
                        className="pt-16 flex flex-wrap justify-center gap-10 text-slate-500 font-black text-[10px] uppercase tracking-[0.3em]"
                    >
                        <span className="flex items-center gap-3"><CheckCircle2 className="h-4 w-4 text-[#39FF14]" /> 50M+ ACTIVE CANDIDATES</span>
                        <span className="flex items-center gap-3"><CheckCircle2 className="h-4 w-4 text-[#39FF14]" /> SECURE VERIFIED PROFILES</span>
                        <span className="flex items-center gap-3"><CheckCircle2 className="h-4 w-4 text-[#39FF14]" /> DIRECT HIRING</span>
                    </motion.div>
                </div>

                {/* Real-time Metrics Grid */}
                <div className="mt-40 grid grid-cols-1 md:grid-cols-3 gap-10">
                    {[
                        { label: 'Active Candidates', value: '50M+', icon: Users, color: 'text-blue-400', accent: 'from-blue-500/20 to-transparent' },
                        { label: 'Verified Partners', value: '200K+', icon: Building2, color: 'text-emerald-400', accent: 'from-[#39FF14]/20 to-transparent' },
                        { label: 'Match Latency', value: '< 48H', icon: Zap, color: 'text-amber-400', accent: 'from-amber-500/20 to-transparent' }
                    ].map((stat, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            viewport={{ once: true }}
                        >
                            <Card3D className="h-full">
                                <Card className="h-full bg-white/[0.02] border border-white/5 p-12 rounded-[48px] hover:bg-white/[0.04] transition-all group backdrop-blur-[40px] shadow-2xl relative overflow-hidden">
                                    <div className={`absolute inset-0 bg-gradient-to-br ${stat.accent} opacity-0 group-hover:opacity-100 transition-opacity duration-700`} />
                                    <div className="relative z-10">
                                        <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-10 bg-white/5 border border-white/10 group-hover:scale-110 group-hover:bg-white/10 transition-all`}>
                                            <stat.icon className={`h-8 w-8 ${stat.color}`} />
                                        </div>
                                        <h3 className="text-6xl font-black mb-2 tracking-tighter text-white">{stat.value}</h3>
                                        <p className="text-slate-500 font-black uppercase tracking-[0.3em] text-[10px]">{stat.label}</p>
                                    </div>
                                </Card>
                            </Card3D>
                        </motion.div>
                    ))}
                </div>

                {/* Core Advantages */}
                <div className="mt-56 space-y-32">
                    <div className="text-center space-y-8">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="text-5xl lg:text-7xl font-black tracking-tighter text-white leading-[0.9]">
                                Hiring <span className="text-primary italic">Advantages.</span>
                            </h2>
                            <p className="text-xl text-slate-400 font-medium max-w-2xl mx-auto mt-8">
                                Eliminate the friction of traditional hiring with our AI-powered recruitment suite.
                            </p>
                        </motion.div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                        {[
                            { title: 'Smart Matching', desc: 'Our algorithm identifies the perfect candidate based on skill and culture alignment.', icon: Network, color: 'text-emerald-400' },
                            { title: 'Verified Identity', desc: 'Rigorous professional verification for every candidate in our marketplace.', icon: Lock, color: 'text-blue-400' },
                            { title: 'Direct Access', desc: 'Communicate directly with candidates via our secure messaging system.', icon: Globe, color: 'text-purple-400' },
                            { title: 'Global Talent', desc: 'Access highly skilled remote talent for specialized roles worldwide.', icon: BarChart3, color: 'text-amber-400' }
                        ].map((feature, idx) => (
                            <motion.div 
                                key={idx} 
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.1 }}
                                viewport={{ once: true }}
                                className="p-4 space-y-8 group"
                            >
                                <div className={`w-14 h-14 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-center group-hover:bg-primary/10 group-hover:border-primary/20 transition-all`}>
                                    <feature.icon className={`h-7 w-7 ${feature.color}`} />
                                </div>
                                <div>
                                    <h3 className="text-2xl font-black text-white mb-4 tracking-tight">{feature.title}</h3>
                                    <p className="text-slate-500 font-medium leading-relaxed text-lg">{feature.desc}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Global Brand Trust */}
                <div className="mt-56 pt-32 border-t border-white/5 text-center space-y-16">
                    <p className="text-slate-600 font-black uppercase tracking-[0.5em] text-[10px]">Strategic Ecosystem Partners</p>
                    <div className="flex flex-wrap justify-center items-center gap-16 lg:gap-32 opacity-20 grayscale hover:grayscale-0 transition-all duration-1000">
                        {['Zomato', 'Flipkart', 'Uber', 'HDFC Bank', 'Swiggy', 'Byju\'s'].map((brand) => (
                            <span key={brand} className="text-3xl font-black tracking-tighter text-white hover:text-primary cursor-default">{brand}</span>
                        ))}
                    </div>
                </div>

                {/* Final Deployment CTA */}
                <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="mt-56 relative rounded-[64px] overflow-hidden p-16 lg:p-32 text-center space-y-12 bg-white/[0.02] border border-white/5 shadow-[0_40px_100px_rgba(0,0,0,0.5)] group backdrop-blur-3xl"
                >
                    <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/10 blur-[160px] rounded-full -mr-96 -mt-96 group-hover:scale-125 transition-transform duration-1000" />
                    
                    <h2 className="text-5xl lg:text-8xl font-black tracking-tighter leading-[0.85] text-white">
                        Ready to <span className="text-primary italic">Hire?</span>
                    </h2>
                    <p className="text-white/60 text-2xl font-medium max-w-2xl mx-auto leading-relaxed">
                        Join the next evolution of talent acquisition. It takes less than 2 minutes to post your first job.
                    </p>
                    <div className="pt-8">
                        <Button 
                            onClick={handlePostJob}
                            className="h-24 px-16 bg-white text-black hover:bg-slate-100 font-black rounded-[32px] text-2xl shadow-2xl transition-all hover:scale-110 active:scale-95 group"
                        >
                            Post First Role 
                            <ArrowRight className="ml-4 h-8 w-8 group-hover:translate-x-2 transition-transform" />
                        </Button>
                    </div>
                </motion.div>
            </div>
            
            {/* Grain Overlay */}
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] pointer-events-none" />
        </div>
    );
};

