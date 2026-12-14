import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import { 
    Lock, 
    Shield, 
    ArrowLeft, 
    Loader2, 
    Eye, 
    EyeOff,
    CheckCircle2,
    RefreshCw
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import Navbar from "@/components/Navbar";
import Background3D from "@/components/Background3D";

export function ResetPassword() {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const handleReset = async (e: React.FormEvent) => {
        e.preventDefault();
        if (password !== confirmPassword) {
            toast.error("Encryption keys do not match. Verification failed.");
            return;
        }

        setLoading(true);
        try {
            const { error } = await supabase.auth.updateUser({
                password: password,
            });
            if (error) throw error;
            
            toast.success("Security keys rotated. Password updated successfully.");
            setTimeout(() => navigate("/login"), 1500);
        } catch (error: any) {
            toast.error(error.message || "Key rotation failed.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#020617] text-white flex flex-col relative overflow-hidden">
            <Helmet>
                <title>Security Override | jobsite.buzz</title>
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
                        <div className="text-center mb-12">
                            <motion.div 
                                initial={{ rotate: -180, scale: 0.5 }}
                                animate={{ rotate: 0, scale: 1 }}
                                transition={{ duration: 1, type: "spring" }}
                                className="inline-flex items-center justify-center w-24 h-24 bg-primary/10 rounded-full mb-8 border border-primary/20 shadow-[0_0_50px_rgba(59,130,246,0.2)] relative"
                            >
                                <RefreshCw className="w-10 h-10 text-primary animate-spin-slow" />
                            </motion.div>
                            <h1 className="text-4xl font-black tracking-tighter mb-4">Security <span className="inline-block text-transparent bg-clip-text bg-gradient-to-r from-[#39FF14] via-[#0FF0FC] to-[#1F51FF] italic pr-8 -mr-6">Override</span></h1>
                            <p className="text-slate-400 font-medium text-lg">Initialize new credential encryption path.</p>
                        </div>

                        <div className="bg-white/5 backdrop-blur-3xl rounded-[40px] p-10 border border-white/5 shadow-2xl relative">
                            <form onSubmit={handleReset} className="space-y-6">
                                <div className="space-y-2">
                                    <Label htmlFor="password" className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 ml-1">New Access Key</Label>
                                    <div className="relative">
                                        <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                                        <Input
                                            id="password"
                                            type={showPassword ? "text" : "password"}
                                            placeholder="••••••••"
                                            className="pl-12 pr-12 h-14 bg-white/5 border-white/5 rounded-2xl text-white font-bold placeholder:text-slate-600 focus:bg-white/10 transition-all border-none ring-1 ring-white/5 focus:ring-primary/40 focus:ring-2"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            required
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white transition-colors"
                                        >
                                            {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                                        </button>
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="confirmPassword" className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 ml-1">Confirm Encryption</Label>
                                    <div className="relative">
                                        <Shield className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                                        <Input
                                            id="confirmPassword"
                                            type={showPassword ? "text" : "password"}
                                            placeholder="••••••••"
                                            className="pl-12 h-14 bg-white/5 border-white/5 rounded-2xl text-white font-bold placeholder:text-slate-600 border-none ring-1 ring-white/5 focus:ring-primary/40 focus:ring-2"
                                            value={confirmPassword}
                                            onChange={(e) => setConfirmPassword(e.target.value)}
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
                                            Apply Override
                                            <CheckCircle2 className="w-5 h-5 group-hover:scale-110 transition-transform" />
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
                    </motion.div>
                </div>
            </div>
            
            {/* Grain Overlay */}
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] pointer-events-none" />
        </div>
    );
}

export default ResetPassword;
