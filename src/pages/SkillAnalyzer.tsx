import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import CareerRoadmap from '../components/CareerRoadmap';
import { analyzeSkills } from '../services/aiService';
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { 
    Zap, 
    CheckCircle2, 
    Shield, 
    Target, 
    Cpu, 
    Sparkles, 
    Globe, 
    ChevronRight,
    FileText,
    TrendingUp,
    Lock
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Background3D from "@/components/Background3D";

export const SkillAnalyzer = () => {
    const navigate = useNavigate();
    const { user } = useAuth();
    const [isPremium, setIsPremium] = useState<boolean | null>(null);
    const [cvText, setCvText] = useState('');
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [analysisResult, setAnalysisResult] = useState<any | null>(null);

    useEffect(() => {
        const checkPremiumStatus = async () => {
            if (!user) {
                setIsPremium(false);
                return;
            }
            const { data, error } = await supabase
                .from("profiles")
                .select("is_premium")
                .eq("id", user.id)
                .single();
            
            if (!error && data) {
                setIsPremium(data.is_premium);
            } else {
                setIsPremium(false);
            }
        };
        checkPremiumStatus();
    }, [user]);

    const handleUpgrade = () => {
        window.open("https://rzp.io/rzp/EaxaRkT", "_blank");
    };

    const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        if (!user) {
            toast.error("Identity Verification Required", { description: "Please authenticate to use the Career Roadmap protocol." });
            navigate("/login");
            return;
        }
        if (!isPremium) {
            toast.error("Premium Access Restricted", { description: "Please upgrade to the $3 protocol to access AI Career Matrix." });
            return;
        }
        const file = e.target.files?.[0];
        if (!file) return;

        setIsAnalyzing(true);
        try {
            let text = '';
            if (file.type === 'application/pdf') {
                const pdfjsLib = await import('pdfjs-dist');
                pdfjsLib.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${pdfjsLib.version}/build/pdf.worker.min.js`;
                const arrayBuffer = await file.arrayBuffer();
                const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
                for (let i = 1; i <= pdf.numPages; i++) {
                    const page = await pdf.getPage(i);
                    const textContent = await page.getTextContent();
                    text += textContent.items.map((item: any) => 'str' in item ? item.str : '').join(' ') + '\n';
                }
            } else {
                text = await file.text();
            }

            setCvText(text);
            const result = await analyzeSkills(text, 'roadmap');
            if (result.success) {
                setAnalysisResult(result.data);
                toast.success("Intelligence Indexing Complete");
            }
        } catch (err) {
            console.error(err);
            toast.error("Data processing failure.");
        } finally {
            setIsAnalyzing(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#020617] text-white flex flex-col relative overflow-hidden selection:bg-primary/30">
            <Helmet>
                <title>Neural Career Roadmap | jobsite.buzz</title>
            </Helmet>

            <Background3D />
            <Navbar />

            <div className="pt-32 pb-20 px-6 relative z-10 flex-1">
                <div className="container mx-auto max-w-7xl">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: "circOut" }}
                    >
                        <div className="text-center mb-16">
                            <motion.div 
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="inline-flex items-center gap-2 px-6 py-2 bg-primary/10 border border-primary/20 rounded-full text-primary mb-6 shadow-[0_0_20px_rgba(59,130,246,0.1)]"
                            >
                                <Zap className="size-4 animate-pulse fill-primary" />
                                <span className="text-[10px] font-black uppercase tracking-[0.3em]">AI-Driven Evolution Protocol</span>
                            </motion.div>
                            
                            <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-6 leading-none">
                                Your Neural <br/>
                                <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent italic">Career Roadmap.</span>
                            </h1>
                            
                            <p className="text-xl text-slate-400 max-w-2xl mx-auto font-medium leading-relaxed">
                                Identify technical gaps and architect your professional evolution with market-synchronized intelligence.
                            </p>
                        </div>
                        
                        {!user ? (
                            <motion.div 
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="max-w-3xl mx-auto bg-white/5 backdrop-blur-3xl border border-white/10 rounded-[40px] p-12 text-center shadow-2xl relative overflow-hidden"
                            >
                                <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
                                <Lock className="w-16 h-16 text-slate-600 mx-auto mb-8 opacity-50" />
                                <h2 className="text-4xl font-black mb-4 uppercase tracking-tighter">Identity Locked</h2>
                                <p className="text-slate-400 text-lg mb-10 max-w-xl mx-auto leading-relaxed font-medium">
                                    Authenticate your node to secure your career telemetry and access personalized AI roadmaps.
                                </p>
                                <Button onClick={() => navigate("/login")} className="h-20 px-12 bg-white text-black hover:bg-slate-100 font-black rounded-2xl text-xl shadow-2xl transition-all hover:scale-[1.02] active:scale-[0.98]">
                                    Initialize Identity
                                </Button>
                            </motion.div>
                        ) : !isPremium ? (
                            <motion.div 
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="max-w-4xl mx-auto bg-white/5 backdrop-blur-3xl border border-primary/20 rounded-[40px] p-16 text-center shadow-[0_0_80px_rgba(59,130,246,0.1)] relative overflow-hidden"
                            >
                               <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
                               <div className="absolute -top-20 -right-20 w-64 h-64 bg-primary/5 blur-[100px] rounded-full" />
                               
                               <div className="inline-flex items-center gap-2 bg-primary/20 text-primary px-6 py-2 rounded-full text-[10px] font-black tracking-widest uppercase mb-10 border border-primary/20">
                                    <Sparkles className="w-4 h-4" /> Premium Protocol Required
                               </div>
                               
                               <h2 className="text-5xl font-black mb-6 uppercase tracking-tighter">Master Your Evolution</h2>
                               <p className="text-slate-400 text-xl mb-12 max-w-2xl mx-auto leading-relaxed font-medium">
                                    Unlock high-fidelity AI-driven roadmaps that pinpoint exact skill vectors required for your target engineering roles.
                                </p>
                               
                               <div className="grid sm:grid-cols-2 gap-6 mb-16 text-left max-w-2xl mx-auto">
                                    <div className="flex items-center gap-4 p-6 bg-white/5 rounded-3xl border border-white/10 group hover:bg-white/10 transition-colors">
                                        <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center border border-emerald-500/20">
                                            <CheckCircle2 className="text-emerald-400 w-5 h-5" />
                                        </div>
                                        <span className="text-xs font-black uppercase tracking-widest text-slate-300">Phase-by-Phase Learning</span>
                                    </div>
                                    <div className="flex items-center gap-4 p-6 bg-white/5 rounded-3xl border border-white/10 group hover:bg-white/10 transition-colors">
                                        <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center border border-emerald-500/20">
                                            <Target className="text-emerald-400 w-5 h-5" />
                                        </div>
                                        <span className="text-xs font-black uppercase tracking-widest text-slate-300">Market Potential Indexing</span>
                                    </div>
                               </div>

                               <div className="flex flex-col items-center gap-6">
                                    <div className="flex items-baseline gap-3">
                                        <span className="text-slate-500 font-bold line-through text-2xl decoration-red-500/50 decoration-2">$99</span>
                                        <div className="flex items-baseline gap-1">
                                            <span className="text-6xl font-black bg-gradient-to-r from-white to-white/60 bg-clip-text text-transparent italic">$3</span>
                                            <span className="text-sm font-black text-slate-500 uppercase tracking-widest">/mo</span>
                                        </div>
                                    </div>
                                    <Button onClick={handleUpgrade} className="h-20 px-16 bg-white text-black hover:bg-slate-100 font-black rounded-[24px] text-xl shadow-[0_20px_40px_rgba(255,255,255,0.1)] transition-all hover:scale-[1.05] active:scale-[0.98] group relative overflow-hidden">
                                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-black/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                                        <Zap className="w-6 h-6 mr-3 fill-black group-hover:scale-110 transition-transform" />
                                        Initialize Protocol
                                    </Button>
                                    <p className="text-[10px] font-black uppercase tracking-[0.3em] text-emerald-400 animate-pulse">Limited Time Discount Deployment Active</p>
                               </div>
                            </motion.div>
                        ) : (
                            <div className="space-y-12">
                                {!analysisResult ? (
                                    <div className="max-w-2xl mx-auto text-center">
                                        <div className="bg-white/5 backdrop-blur-3xl border border-white/10 rounded-[40px] p-16 shadow-2xl relative overflow-hidden group">
                                            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
                                            <h2 className="text-3xl font-black mb-4 uppercase tracking-tight text-white">Neural Interface</h2>
                                            <p className="mb-12 text-slate-400 text-lg font-medium leading-relaxed">
                                                Upload your current metadata (Resume) to trigger the indexing algorithm.
                                            </p>
                                            
                                            <div className="relative border-2 border-dashed border-white/10 rounded-[32px] p-16 transition-all group-hover:border-primary/50 bg-white/[0.02] group-hover:bg-white/[0.05]">
                                                {isAnalyzing ? (
                                                    <div className="flex flex-col items-center gap-6">
                                                        <div className="relative w-20 h-20">
                                                            <div className="absolute inset-0 border-4 border-primary/20 rounded-full" />
                                                            <div className="absolute inset-0 border-4 border-primary border-t-transparent rounded-full animate-spin" />
                                                            <Cpu className="absolute inset-0 m-auto w-8 h-8 text-primary animate-pulse" />
                                                        </div>
                                                        <div className="space-y-2">
                                                            <p className="text-primary font-black uppercase tracking-[0.2em] animate-pulse">Analyzing Vectors...</p>
                                                            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Market Alignment in progress</p>
                                                        </div>
                                                    </div>
                                                ) : (
                                                    <>
                                                        <input 
                                                            type="file" 
                                                            accept=".pdf,.txt" 
                                                            onChange={handleFileUpload}
                                                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                                                        />
                                                        <div className="flex flex-col items-center">
                                                            <div className="w-20 h-20 rounded-[24px] bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform border border-white/10">
                                                                <FileText className="w-10 h-10 text-slate-400 group-hover:text-primary transition-colors" />
                                                            </div>
                                                            <div className="bg-white text-black px-10 py-5 rounded-2xl font-black uppercase tracking-widest text-xs shadow-2xl group-hover:bg-slate-100 transition-colors">
                                                                Upload Terminal Data
                                                            </div>
                                                            <p className="mt-6 text-slate-500 font-bold uppercase text-[9px] tracking-[0.3em]">PDF / TXT NODE ONLY</p>
                                                        </div>
                                                    </>
                                                )}
                                            </div>
                                            
                                            <div className="mt-12 flex items-center justify-center gap-8 opacity-40">
                                                <div className="flex items-center gap-2">
                                                    <Shield className="w-4 h-4" />
                                                    <span className="text-[9px] font-black uppercase tracking-widest">AES-256</span>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <Globe className="w-4 h-4" />
                                                    <span className="text-[9px] font-black uppercase tracking-widest">Global Link</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ) : (
                                    <motion.div 
                                        initial={{ opacity: 0, y: 30 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="grid grid-cols-1 lg:grid-cols-12 gap-10"
                                    >
                                        <div className="lg:col-span-4 space-y-8">
                                            <div className="bg-white/5 backdrop-blur-3xl border border-white/10 rounded-[32px] p-8 shadow-2xl relative overflow-hidden">
                                                <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
                                                <h2 className="text-xl font-black mb-8 flex items-center gap-3 uppercase tracking-tight">
                                                    <Globe className="w-5 h-5 text-primary" /> Intelligence Detected
                                                </h2>
                                                <div className="flex flex-wrap gap-2">
                                                    {(analysisResult.existingSkills || []).map((skill: any) => (
                                                        <span key={skill.name} className="bg-primary/10 text-primary border border-primary/20 px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-primary/20 transition-colors">
                                                            {skill.name} <span className="text-white/40 ml-1">[{skill.level}]</span>
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>
                                            
                                            <div className="bg-white/5 backdrop-blur-3xl border-l-[4px] border-l-primary border-t border-b border-r border-white/10 rounded-[32px] p-8 shadow-2xl">
                                                <h2 className="text-xl font-black mb-8 flex items-center gap-3 uppercase tracking-tight">
                                                    <Target className="w-5 h-5 text-primary" /> Skill Vector Gaps
                                                </h2>
                                                <div className="space-y-6">
                                                    {(analysisResult.skillGaps || []).slice(0, 3).map((gap: any) => (
                                                        <div key={gap.skill} className="border-b border-white/5 pb-6 last:border-0 last:pb-0">
                                                            <p className="font-black text-xs uppercase tracking-widest text-white mb-2">{gap.skill}</p>
                                                            <p className="text-[11px] text-slate-400 leading-relaxed font-medium">{gap.description}</p>
                                                        </div>
                                                    ))}
                                                </div>
                                                <Button 
                                                    onClick={() => setAnalysisResult(null)}
                                                    variant="ghost"
                                                    className="mt-8 w-full h-12 bg-white/5 hover:bg-white/10 rounded-xl text-[10px] font-black uppercase tracking-widest text-slate-500 hover:text-white transition-all"
                                                >
                                                    Reset Analysis Engine
                                                </Button>
                                            </div>
                                        </div>
                                        
                                        <div className="lg:col-span-8 bg-white/5 backdrop-blur-3xl border border-white/10 rounded-[40px] p-8 shadow-2xl">
                                            <CareerRoadmap 
                                                fullRoadmap={analysisResult} 
                                            />
                                        </div>
                                    </motion.div>
                                )}
                            </div>
                        )}
                    </motion.div>
                </div>
            </div>
            
            {/* Dynamic Grain Mesh */}
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] pointer-events-none" />
        </div>
    );
};


