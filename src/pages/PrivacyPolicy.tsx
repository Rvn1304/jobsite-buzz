import React from 'react';
import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import { Shield, Eye, Lock, Globe, ArrowLeft, Database } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from '../components/Navbar';
import Background3D from '../components/Background3D';

export const PrivacyPolicy = () => {
    return (
        <div className="min-h-screen bg-[#020617] text-white flex flex-col relative overflow-hidden">
            <Helmet>
                <title>Privacy Protocols | jobsite.buzz</title>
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
                        <div className="inline-flex items-center justify-center w-20 h-20 bg-[#39FF14]/10 rounded-[28px] mb-8 border border-[#39FF14]/20 shadow-2xl relative group">
                            <Shield className="w-10 h-10 text-[#39FF14] relative z-10" />
                        </div>
                        <h1 className="text-5xl lg:text-7xl font-black tracking-tighter mb-4 text-white">Privacy <span className="inline-block text-transparent bg-clip-text bg-gradient-to-r from-[#39FF14] via-[#0FF0FC] to-[#1F51FF] italic pr-8 -mr-6">Protocols</span></h1>
                        <p className="text-slate-400 font-medium text-lg max-w-2xl mx-auto">Our commitment to data sovereignty and neural asset protection.</p>
                    </motion.div>

                    <motion.div 
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="bg-white/[0.02] backdrop-blur-3xl rounded-[48px] p-10 lg:p-16 border border-white/5 shadow-2xl relative overflow-hidden"
                    >
                        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#39FF14]/30 to-transparent" />
                        
                        <div className="space-y-12 text-slate-400 font-medium leading-relaxed">
                            <p className="text-xl text-white font-bold tracking-tight">At jobsite.buzz, your data is treated as a high-fidelity sovereign asset. These protocols outline our neural data handling procedures.</p>
                            
                            <section className="space-y-4">
                                <div className="flex items-center gap-4 mb-2">
                                    <div className="w-8 h-8 rounded-lg bg-[#39FF14]/10 flex items-center justify-center border border-[#39FF14]/20">
                                        <Database className="w-4 h-4 text-[#39FF14]" />
                                    </div>
                                    <h2 className="text-xl font-black text-white uppercase tracking-tight">01. Data Acquisition</h2>
                                </div>
                                <p>We acquire basic identity metrics (Email, Encrypted Credentials) via the Supabase Auth bridge. Any resume or CV files uploaded to the jobsite.buzz ecosystem are indexed specifically for neural analysis. Financial meta-data is handled exclusively by our capital processing partner, Razorpay, and never touches our core servers.</p>
                            </section>
                            
                            <section className="space-y-4">
                                <div className="flex items-center gap-4 mb-2">
                                    <div className="w-8 h-8 rounded-lg bg-[#39FF14]/10 flex items-center justify-center border border-[#39FF14]/20">
                                        <Eye className="w-4 h-4 text-[#39FF14]" />
                                    </div>
                                    <h2 className="text-xl font-black text-white uppercase tracking-tight">02. Neural Processing</h2>
                                </div>
                                <p>Your career assets are processed by Gemini LLM nodes to generate optimization vectors and trajectory maps. We enforce a zero-retention policy for training: your private metrics are never used to train public models. The intelligence derived is for your exclusive execution.</p>
                            </section>
                            
                            <section className="space-y-4">
                                <div className="flex items-center gap-4 mb-2">
                                    <div className="w-8 h-8 rounded-lg bg-[#39FF14]/10 flex items-center justify-center border border-[#39FF14]/20">
                                        <Globe className="w-4 h-4 text-[#39FF14]" />
                                    </div>
                                    <h2 className="text-xl font-black text-white uppercase tracking-tight">03. Distribution Protocols</h2>
                                </div>
                                <p>jobsite.buzz operates on a zero-distribution mandate. We do not engage in the exchange or sale of user data to third-party entities. Information transfers only occur within our encrypted infrastructure stack (Supabase, Razorpay, Google AI) as required to maintain service continuity.</p>
                            </section>
                            
                            <section className="space-y-4">
                                <div className="flex items-center gap-4 mb-2">
                                    <div className="w-8 h-8 rounded-lg bg-[#39FF14]/10 flex items-center justify-center border border-[#39FF14]/20">
                                        <Lock className="w-4 h-4 text-[#39FF14]" />
                                    </div>
                                    <h2 className="text-xl font-black text-white uppercase tracking-tight">04. Node Deletion</h2>
                                </div>
                                <p>You maintain full sovereignty over your node. To initiate a permanent data wipe or account termination, transmit a request to our support frequency at **support@jobsite.buzz**. Once verified, all associated neural shards will be erased from our primary clusters.</p>
                            </section>
                            
                            <div className="pt-16 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-8">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
                                        <Lock className="w-6 h-6 text-slate-500" />
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">Protection Tier</span>
                                        <span className="text-sm font-bold text-white">Quantum Grade Encryption</span>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-500 block">Last Verification</span>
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


