import React from 'react';
import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import { Mail, Phone, MapPin, ArrowLeft, Send } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from '../components/Navbar';
import Background3D from '../components/Background3D';
import { Button } from "@/components/ui/button";

export const Contact = () => {
    return (
        <div className="min-h-screen bg-[#020617] text-white flex flex-col relative overflow-hidden">
            <Helmet>
                <title>Contact Us | jobsite.buzz</title>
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
                            <Send className="w-10 h-10 text-[#0FF0FC] relative z-10" />
                        </div>
                        <h1 className="text-5xl lg:text-7xl font-black tracking-tighter mb-4 text-white">Contact <span className="inline-block text-transparent bg-clip-text bg-gradient-to-r from-[#39FF14] via-[#0FF0FC] to-[#1F51FF] italic pr-8 -mr-6">Terminal</span></h1>
                        <p className="text-slate-400 font-medium text-lg max-w-2xl mx-auto">Establish a direct connection with the jobsite.buzz engineering and support team.</p>
                    </motion.div>
 
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="bg-white/[0.02] backdrop-blur-3xl rounded-[48px] p-10 lg:p-16 border border-white/5 shadow-2xl relative overflow-hidden"
                    >
                        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#0FF0FC]/30 to-transparent" />
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                            <div className="space-y-12">
                                <div>
                                    <h3 className="text-2xl font-black text-white uppercase tracking-tight mb-6">Reach Out</h3>
                                    <p className="text-slate-400 mb-8 leading-relaxed">Whether you have questions about our ATS Analyzer, need support with your Pro Membership, or want to explore enterprise partnerships, our nodes are always active.</p>
                                </div>
                                
                                <div className="space-y-6">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-xl bg-[#39FF14]/10 flex items-center justify-center border border-[#39FF14]/20">
                                            <Mail className="w-5 h-5 text-[#39FF14]" />
                                        </div>
                                        <div>
                                            <div className="text-[10px] font-black uppercase tracking-widest text-slate-500">Email Comm</div>
                                            <div className="text-white font-medium">support@jobsite.buzz</div>
                                        </div>
                                    </div>
                                    
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-xl bg-[#0FF0FC]/10 flex items-center justify-center border border-[#0FF0FC]/20">
                                            <Phone className="w-5 h-5 text-[#0FF0FC]" />
                                        </div>
                                        <div>
                                            <div className="text-[10px] font-black uppercase tracking-widest text-slate-500">Direct Line</div>
                                            <div className="text-white font-medium">+1 (800) 555-0199</div>
                                        </div>
                                    </div>
                                    
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-xl bg-[#1F51FF]/10 flex items-center justify-center border border-[#1F51FF]/20">
                                            <MapPin className="w-5 h-5 text-[#1F51FF]" />
                                        </div>
                                        <div>
                                            <div className="text-[10px] font-black uppercase tracking-widest text-slate-500">HQ Node</div>
                                            <div className="text-white font-medium">Koramangala, Bengaluru, India</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            
                            <div className="bg-[#020617]/50 rounded-3xl p-8 border border-white/5">
                                <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Your Name</label>
                                        <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-[#0FF0FC]/50 transition-colors" placeholder="John Doe" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Email Address</label>
                                        <input type="email" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-[#0FF0FC]/50 transition-colors" placeholder="john@example.com" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Message</label>
                                        <textarea rows={4} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-[#0FF0FC]/50 transition-colors resize-none" placeholder="How can we assist you?"></textarea>
                                    </div>
                                    <Button className="w-full h-12 bg-[#39FF14] hover:bg-[#39FF14]/90 text-black hover:shadow-[0_0_20px_rgba(57,255,20,0.4)] font-black uppercase tracking-widest rounded-xl transition-all border-none">
                                        Transmit Message
                                    </Button>
                                </form>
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

            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] pointer-events-none" />
        </div>
    );
};

export default Contact;
