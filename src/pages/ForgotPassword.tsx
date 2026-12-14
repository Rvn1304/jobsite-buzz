import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import { 
    Mail, 
    Shield, 
    ArrowLeft, 
    Loader2, 
    Sparkles, 
    CheckCircle2,
    Lock
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import Navbar from "@/components/Navbar";
import Background3D from "@/components/Background3D";

export function ForgotPassword() {
    const [loading, setLoading] = useState(false);
    const [email, setEmail] = useState("");
    const [sent, setSent] = useState(false);

    const handleReset = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const { error } = await supabase.auth.resetPasswordForEmail(email, {
                redirectTo: `${window.location.origin}/reset-password`,
            });
            if (error) throw error;
            
            setSent(true);
            toast.success("Security relay initiated. Check your inbox.");
        } catch (error: any) {
            toast.error(error.message || "Security override failed.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#020617] text-white flex flex-col relative overflow-hidden">
            <Helmet>
                <title>Identity Recovery | jobsite.buzz</title>
            </Helmet>
            
            <Background3D />
            <Navbar />

            <div className="flex-1 flex items-center justify-center p-6 pt-32 pb-20 z-10">
                <div className="w-full max-w-md">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, ease: "circOut" }}
                    >
                        {!sent ? (
                            <>
                                <div className="text-center mb-12">
                                    <motion.div 
                                        initial={{ rotate: -10, scale: 0.8 }}
                                        animate={{ rotate: 0, scale: 1 }}
                                        className="inline-flex items-center justify-center w-24 h-24 bg-primary/10 rounded-[32px] mb-8 border border-primary/20 shadow-2xl relative group"
                                    >
                                        <div className="absolute inset-0 bg-primary/20 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
                                        <Shield className="w-10 h-10 text-primary relative z-10 animate-pulse" />
                                    </motion.div>
                                    <h1 className="text-4xl font-black tracking-tighter mb-4">Identity <span className="inline-block text-transparent bg-clip-text bg-gradient-to-r from-[#39FF14] via-[#0FF0FC] to-[#1F51FF] italic pr-8 -mr-6">Recovery</span></h1>
                                    <p className="text-slate-400 font-medium text-lg">Initialize security relay to regain access.</p>
                                </div>

                                <div className="bg-white/5 backdrop-blur-3xl rounded-[40px] p-10 border border-white/5 shadow-2xl relative overflow-hidden">
                                    <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
                                    
                                    <form onSubmit={handleReset} className="space-y-6">
                                        <div className="space-y-2">
                                            <Label htmlFor="email" className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 ml-1">Identity Email</Label>
                                            <div className="relative">
                                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                                                <Input
                                                    id="email"
                                                    type="email"
                                                    placeholder="identity@global.stack"
                                                    className="pl-12 h-14 bg-white/5 border-white/5 rounded-2xl text-white font-bold placeholder:text-slate-600 focus:bg-white/10 transition-all border-none ring-1 ring-white/5 focus:ring-primary/40 focus:ring-2"
                                                    value={email}
                                                    onChange={(e) => setEmail(e.target.value)}
                                                    required
                                                />
                                            </div>
                                        </div>

                                        <Button
                                            type="submit"
                                            disabled={loading}
                                            className="w-full h-16 bg-white text-black hover:bg-slate-100 font-black rounded-2xl text-lg shadow-2xl transition-all hover:scale-[1.02] active:scale-[0.98] group mt-4 border-none"
                                        >
                                            {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : (
                                                <span className="flex items-center gap-2">
                                                    Initialize Relay
                                                    <Sparkles className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                                                </span>
                                            )}
                                        </Button>
                                        
                                        <div className="text-center pt-4">
                                            <Link to="/login" className="text-[11px] font-black uppercase tracking-[0.3em] text-slate-500 hover:text-white transition-colors flex items-center justify-center gap-2">
                                                <ArrowLeft className="w-3.5 h-3.5" />
                                                Back to Identity
                                            </Link>
                                        </div>
                                    </form>
                                </div>
                            </>
                        ) : (
                            <div className="text-center">
                                <motion.div 
                                    initial={{ scale: 0.5, opacity: 0 }}
                                    animate={{ scale: 1, opacity: 1 }}
                                    className="inline-flex items-center justify-center w-24 h-24 bg-emerald-500/20 rounded-[32px] mb-8 border border-emerald-500/20 shadow-[0_0_50px_rgba(16,185,129,0.2)]"
                                >
                                    <CheckCircle2 className="w-10 h-10 text-emerald-400" />
                                </motion.div>
                                <h1 className="text-4xl font-black tracking-tighter mb-4 text-emerald-400">Relay Sent.</h1>
                                <p className="text-slate-400 font-medium text-lg mb-10 max-w-sm mx-auto"> Check your inbox for the security override link and follow the instructions.</p>
                                <Link 
                                    to="/login"
                                    className="inline-flex items-center justify-center h-16 px-10 bg-white/5 border border-white/10 rounded-2xl text-white font-black uppercase tracking-[0.1em] text-xs hover:bg-white/10 transition-all"
                                >
                                    Return to Identity
                                </Link>
                            </div>
                        )}
                    </motion.div>
                </div>
            </div>
            
            {/* Grain Overlay */}
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] pointer-events-none" />
        </div>
    );
}

export default ForgotPassword;
