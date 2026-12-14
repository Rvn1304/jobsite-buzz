import React from 'react';
import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import { Shield, FileText, Lock, Globe, ArrowLeft, Scale } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from '../components/Navbar';
import Background3D from '../components/Background3D';
import { Badge } from "@/components/ui/badge";

export const TermsAndConditions = () => {
    return (
        <div className="min-h-screen bg-[#020617] text-white flex flex-col relative overflow-hidden">
            <Helmet>
                <title>Terms of Engagement | jobsite.buzz</title>
            </Helmet>
            
            <Background3D />
            <Navbar />

            <main className="flex-1 relative z-10 pt-40 pb-32 px-6">
                <div className="max-w-4xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-center mb-16"
                    >
                        <div className="inline-flex items-center justify-center w-20 h-20 bg-[#0FF0FC]/10 rounded-[28px] mb-8 border border-[#0FF0FC]/20 shadow-2xl relative group shadow-[#0FF0FC]/15">
                            <Scale className="w-10 h-10 text-[#0FF0FC] relative z-10" />
                        </div>
                        <h1 className="text-5xl lg:text-7xl font-black tracking-tighter mb-4 text-white">Terms of <span className="inline-block text-transparent bg-clip-text bg-gradient-to-r from-[#39FF14] via-[#0FF0FC] to-[#1F51FF] italic pr-8 -mr-6">Engagement</span></h1>
                        <p className="text-slate-400 font-medium text-lg max-w-2xl mx-auto">The legal protocols governing your interactions with the jobsite.buzz ecosystem.</p>
                    </motion.div>

                    <motion.div 
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="bg-white/[0.02] backdrop-blur-3xl rounded-[48px] p-10 lg:p-16 border border-white/5 shadow-2xl relative overflow-hidden"
                    >
                        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#0FF0FC]/30 to-transparent" />
                        
                        <div className="space-y-12 text-slate-400 font-medium leading-relaxed">
                            <section className="space-y-4">
                                <div className="flex items-center gap-4 mb-2">
                                    <div className="w-8 h-8 rounded-lg bg-[#39FF14]/10 flex items-center justify-center border border-[#39FF14]/20">
                                        <span className="text-xs font-black text-[#39FF14]">01</span>
                                    </div>
                                    <h2 className="text-xl font-black text-white uppercase tracking-tight">Acceptance of Protocols</h2>
                                </div>
                                <p>By accessing and utilizing the jobsite.buzz neural marketplace, you acknowledge and agree to be strictly bound by these Terms of Engagement. These protocols constitute a legally binding agreement between you and the jobsite.buzz Entity. Failure to comply with these terms will result in immediate termination of your access key.</p>
                            </section>
                            
                            <section className="space-y-4">
                                <div className="flex items-center gap-4 mb-2">
                                    <div className="w-8 h-8 rounded-lg bg-[#39FF14]/10 flex items-center justify-center border border-[#39FF14]/20">
                                        <span className="text-xs font-black text-[#39FF14]">02</span>
                                    </div>
                                    <h2 className="text-xl font-black text-white uppercase tracking-tight">Ecosystem Services</h2>
                                </div>
                                <p>jobsite.buzz provides AI-collated career intelligence, including but not limited to: ATS optimization nodes, career path trajectory mapping, and simulated interview environments. While we leverage advanced Large Language Models, all outputs are advisory and do not guarantee specific employment outcomes.</p>
                            </section>
                            
                            <section className="space-y-4">
                                <div className="flex items-center gap-4 mb-2">
                                    <div className="w-8 h-8 rounded-lg bg-[#39FF14]/10 flex items-center justify-center border border-[#39FF14]/20">
                                        <span className="text-xs font-black text-[#39FF14]">03</span>
                                    </div>
                                    <h2 className="text-xl font-black text-white uppercase tracking-tight">Pro Membership & Capital Exchange</h2>
                                </div>
                                <p>Access to advanced AI modules requires a capital exchange designated as "Pro Membership". Currently, this is a one-time deployment fee. We utilize secure encryption for all financial transmissions. We reserve the right to recalibrate pricing structures and introduce new tiered access protocols at any point in the future.</p>
                            </section>
                            
                            <section className="space-y-4 p-8 rounded-3xl bg-red-500/5 border border-red-500/10">
                                <div className="flex items-center gap-4 mb-2">
                                    <div className="w-8 h-8 rounded-lg bg-red-500/10 flex items-center justify-center border border-red-500/20">
                                        <span className="text-xs font-black text-red-400">04</span>
                                    </div>
                                    <h2 className="text-xl font-black text-red-100 uppercase tracking-tight">Zero-Refund Protocol</h2>
                                    <Badge variant="outline" className="ml-auto border-red-500/30 text-red-400 font-black text-[9px]">CRITICAL</Badge>
                                </div>
                                <p className="text-red-100/60 font-bold">Due to the immediate provisioning of high-compute AI resources and digital asset accessibility, **all capital exchanges are final**. jobsite.buzz does not permit refunds, credits, or chargebacks for any deployed features or memberships once initialized.</p>
                            </section>
                            
                            <section className="space-y-4">
                                <div className="flex items-center gap-4 mb-2">
                                    <div className="w-8 h-8 rounded-lg bg-[#39FF14]/10 flex items-center justify-center border border-[#39FF14]/20">
                                        <span className="text-xs font-black text-[#39FF14]">05</span>
                                    </div>
                                    <h2 className="text-xl font-black text-white uppercase tracking-tight">Sovereign Conduct</h2>
                                </div>
                                <p>As a node within the jobsite.buzz network, you are responsible for the integrity of the data you upload. Attempts to reverse-engineer, scrape, or probe the security boundaries of the jobsite.buzz infrastructure are strictly prohibited and will be met with legal countermeasures.</p>
                            </section>
                            
                            <section className="space-y-4">
                                <div className="flex items-center gap-4 mb-2">
                                    <div className="w-8 h-8 rounded-lg bg-[#39FF14]/10 flex items-center justify-center border border-[#39FF14]/20">
                                        <span className="text-xs font-black text-[#39FF14]">06</span>
                                    </div>
                                    <h2 className="text-xl font-black text-white uppercase tracking-tight">Liability Limitations</h2>
                                    <Badge variant="outline" className="ml-auto border-[#39FF14]/30 text-[#39FF14] font-black text-[9px]">STANDARD</Badge>
                                </div>
                                <p>The jobsite.buzz Entity provides career guidance through automated intelligence. We do not assume liability for the ultimate success of your professional endeavors. All job applications, interview performances, and employment decisions remain your sovereign responsibility.</p>
                            </section>
                            
                            <div className="pt-16 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-8">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
                                        <Shield className="w-6 h-6 text-slate-500" />
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">Security Index</span>
                                        <span className="text-sm font-bold text-white">AES-256 Protected</span>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-500 block">Last Calibration</span>
                                    <span className="text-sm font-bold text-white">March 12, 2026</span>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    <div className="mt-12 text-center">
                         <Link to="/" className="inline-flex items-center gap-2 text-[11px] font-black uppercase tracking-[0.3em] text-slate-500 hover:text-white transition-colors group">
                            <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
                            Return to Home
                        </Link>
                    </div>
                </div>
            </main>

            {/* Grain Overlay */}
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] pointer-events-none" />
        </div>
    );
};
