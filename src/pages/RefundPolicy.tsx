import React from 'react';
import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import { Shield, CreditCard, RefreshCcw, ArrowLeft, Ban } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from '../components/Navbar';
import Background3D from '../components/Background3D';

export const RefundPolicy = () => {
    return (
        <div className="min-h-screen bg-[#020617] text-white flex flex-col relative overflow-hidden">
            <Helmet>
                <title>Capital Protocol | jobsite.buzz</title>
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
                            <CreditCard className="w-10 h-10 text-[#0FF0FC] relative z-10" />
                        </div>
                        <h1 className="text-5xl lg:text-7xl font-black tracking-tighter mb-4 text-white">Capital <span className="inline-block text-transparent bg-clip-text bg-gradient-to-r from-[#39FF14] via-[#0FF0FC] to-[#1F51FF] italic pr-8 -mr-6">Protection</span></h1>
                        <p className="text-slate-400 font-medium text-lg max-w-2xl mx-auto">Cancellation protocols and capital distribution policies.</p>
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
                                    <div className="w-8 h-8 rounded-lg bg-red-500/10 flex items-center justify-center border border-red-500/20">
                                        <Ban className="w-4 h-4 text-red-400" />
                                    </div>
                                    <h2 className="text-xl font-black text-white uppercase tracking-tight">01. Finality Declaration</h2>
                                </div>
                                <p>All transactions within the jobsite.buzz ecosystem are finalized upon initialization. We provide advanced digital intelligence (ATS Shards, AI Trajectory Maps, Simulated Environments) which utilize significant compute power and real-time LLM resources. Consequently, **all capital exchanges are non-refundable** once the assets have been deployed to your account.</p>
                            </section>
                            
                            <section className="space-y-4">
                                <div className="flex items-center gap-4 mb-2">
                                    <div className="w-8 h-8 rounded-lg bg-[#0FF0FC]/10 flex items-center justify-center border border-[#0FF0FC]/20">
                                        <Shield className="w-4 h-4 text-[#0FF0FC]" />
                                    </div>
                                    <h2 className="text-xl font-black text-white uppercase tracking-tight">02. Subscription Variance</h2>
                                </div>
                                <p>Pro Membership represents a sovereign lifecycle license. This is a one-time deployment fee, not a recurring subscription. As there are no automated renewal charges, there are no cancellation protocols required to prevent future capital drain.</p>
                            </section>
                            
                            <section className="space-y-4 p-8 rounded-3xl bg-[#0FF0FC]/5 border border-[#0FF0FC]/10">
                                <div className="flex items-center gap-4 mb-2">
                                    <div className="w-8 h-8 rounded-lg bg-[#0FF0FC]/10 flex items-center justify-center border border-[#0FF0FC]/20">
                                        <RefreshCcw className="w-4 h-4 text-[#0FF0FC]" />
                                    </div>
                                    <h2 className="text-xl font-black text-[#0FF0FC] uppercase tracking-tight">03. Protocol Exceptions</h2>
                                </div>
                                <p className="text-slate-300 font-bold">Capital restitution will only be considered in the rare event of a confirmed multi-transaction collision for the same node. If you detect a double-deployment on your financial log, transmit your transaction IDs to our support terminal at **support@jobsite.buzz** for manual verification.</p>
                            </section>
                            
                            <div className="pt-16 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-8">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
                                        <Shield className="w-6 h-6 text-slate-500" />
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">Security Index</span>
                                        <span className="text-sm font-bold text-white">Capital Shield Active</span>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-500 block">System Update</span>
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


