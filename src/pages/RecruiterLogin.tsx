import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Helmet } from "react-helmet-async";
import { 
    Mail, 
    Lock, 
    User, 
    Building2, 
    ArrowLeft, 
    Briefcase, 
    Sparkles, 
    ChevronRight, 
    Loader2, 
    Eye, 
    EyeOff,
    CheckCircle2,
    Shield
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import Navbar from "@/components/Navbar";
import Background3D from "@/components/Background3D";

export function RecruiterLogin() {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [formData, setFormData] = useState({
        email: "",
        password: "",
        fullName: "",
        companyName: "",
    });

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            const { error } = await supabase.auth.signInWithPassword({
                email: formData.email,
                password: formData.password,
            });
            if (error) throw error;
            
            toast.success("Command access granted. Welcome back, Recruiter.");
            setTimeout(() => navigate("/recruiter-dashboard"), 1000);
        } catch (error: any) {
            toast.error(error.message || "Credential verification failed.");
        } finally {
            setLoading(false);
        }
    };

    const handleSignup = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            const { data, error } = await supabase.auth.signUp({
                email: formData.email,
                password: formData.password,
                options: {
                    data: {
                        full_name: formData.fullName,
                        company_name: formData.companyName,
                        role: 'recruiter',
                    }
                }
            });
            if (error) throw error;

            if (data.user) {
                // Upsert profile
                await supabase.from('profiles').upsert({
                    id: data.user.id,
                    email: formData.email,
                    full_name: formData.fullName,
                    company_name: formData.companyName,
                    role: 'recruiter',
                });
                
                await supabase.from('user_roles').upsert({
                    user_id: data.user.id,
                    role: 'recruiter',
                });
            }

            toast.success("Recruiter Protocol initialized. Account created.");
            setTimeout(() => navigate("/recruiter-dashboard"), 1000);
        } catch (error: any) {
            toast.error(error.message || "Account initialization failed.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#020617] text-white flex flex-col relative overflow-hidden">
            <Helmet>
                <title>Recruiter Command | jobsite.buzz</title>
            </Helmet>
            
            <Background3D />
            <Navbar />

            <div className="flex-1 flex items-center justify-center p-6 pt-32 pb-20 z-10">
                <div className="w-full max-w-lg">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: "circOut" }}
                    >
                        <div className="text-center mb-12">
                            <motion.div 
                                initial={{ scale: 0.8, rotate: -10 }}
                                animate={{ scale: 1, rotate: 0 }}
                                className="inline-flex items-center justify-center w-28 h-28 bg-[#39FF14]/20 rounded-[40px] mb-8 border border-[#39FF14]/20 shadow-2xl relative group"
                            >
                                <div className="absolute inset-0 bg-[#39FF14]/20 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity" />
                                <Shield className="w-12 h-12 text-[#39FF14] relative z-10 animate-pulse" />
                            </motion.div>
                            <h1 className="text-6xl font-black tracking-tighter mb-4">Recruiter <span className="text-[#39FF14] italic">Command.</span></h1>
                            <p className="text-slate-400 font-medium text-xl">Deploy requirements. Index elite talent nodes instantly.</p>
                        </div>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                            className="bg-white/5 backdrop-blur-3xl rounded-[64px] p-12 border border-white/5 shadow-[0_40px_100px_rgba(0,0,0,0.5)] relative overflow-hidden"
                        >
                            <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[#39FF14]/30 to-transparent" />
                            
                            <Tabs defaultValue="login" className="w-full relative z-10">
                                <TabsList className="grid w-full grid-cols-2 mb-10 bg-white/5 p-2 rounded-2xl border border-white/5">
                                    <TabsTrigger value="login" className="rounded-xl data-[state=active]:bg-white data-[state=active]:text-black font-black uppercase text-[11px] tracking-widest transition-all">Sign In</TabsTrigger>
                                    <TabsTrigger value="signup" className="rounded-xl data-[state=active]:bg-white data-[state=active]:text-black font-black uppercase text-[11px] tracking-widest transition-all">Start Deploying</TabsTrigger>
                                </TabsList>

                                <TabsContent value="login" className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                                    <form onSubmit={handleLogin} className="space-y-6">
                                        <div className="space-y-2">
                                            <Label htmlFor="email" className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 ml-1 text-emerald-500/80">Command Email</Label>
                                            <div className="relative">
                                                <Mail className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                                                <Input
                                                    id="email"
                                                    type="email"
                                                    placeholder="admin@enterprise.ai"
                                                    className="pl-14 h-16 bg-white/5 border-white/5 rounded-2xl text-white font-bold placeholder:text-slate-600 focus:bg-white/10 transition-all border-none ring-1 ring-white/5 focus:ring-[#39FF14]/40 focus:ring-2"
                                                    value={formData.email}
                                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                                    required
                                                />
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <div className="flex justify-between items-center px-1">
                                                <Label htmlFor="password" className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 text-emerald-500/80">Access Key</Label>
                                                <Link to="/forgot-password" title="Initialize security relay" className="text-[10px] font-black uppercase tracking-widest text-[#39FF14] hover:text-[#00C298] transition-colors">Credential Recovery</Link>
                                            </div>
                                            <div className="relative">
                                                <Lock className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                                                <Input
                                                    id="password"
                                                    type={showPassword ? "text" : "password"}
                                                    placeholder="••••••••"
                                                    className="pl-14 pr-12 h-16 bg-white/5 border-white/5 rounded-2xl text-white font-bold placeholder:text-slate-600 border-none ring-1 ring-white/5 focus:ring-[#39FF14]/40 focus:ring-2"
                                                    value={formData.password}
                                                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                                    required
                                                />
                                                <button
                                                    type="button"
                                                    onClick={() => setShowPassword(!showPassword)}
                                                    className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white transition-colors"
                                                >
                                                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                                                </button>
                                            </div>
                                        </div>

                                        <Button
                                            type="submit"
                                            disabled={loading}
                                            className="w-full h-18 bg-white text-black hover:bg-slate-100 font-black rounded-2xl text-xl shadow-2xl transition-all hover:scale-[1.02] active:scale-[0.98] group mt-6 border-none"
                                        >
                                            {loading ? <Loader2 className="w-7 h-7 animate-spin" /> : (
                                                <span className="flex items-center gap-2">
                                                    Enter Command Suite
                                                    <ChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                                                </span>
                                            )}
                                        </Button>
                                    </form>
                                </TabsContent>

                                <TabsContent value="signup" className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                                    <form onSubmit={handleSignup} className="space-y-6">
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                            <div className="space-y-2">
                                                <Label htmlFor="fullName" className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 ml-1">Full Name</Label>
                                                <div className="relative">
                                                    <User className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                                                    <Input
                                                        id="fullName"
                                                        type="text"
                                                        placeholder="Erik Prince"
                                                        className="pl-14 h-16 bg-white/5 border-white/5 rounded-2xl text-white font-bold placeholder:text-slate-600 border-none ring-1 ring-white/5 focus:ring-[#39FF14]/40 focus:ring-2"
                                                        value={formData.fullName}
                                                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                                                        required
                                                    />
                                                </div>
                                            </div>
                                            <div className="space-y-2">
                                                <Label htmlFor="companyName" className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 ml-1">Entity Name</Label>
                                                <div className="relative">
                                                    <Building2 className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                                                    <Input
                                                        id="companyName"
                                                        type="text"
                                                        placeholder="NeuralLink"
                                                        className="pl-14 h-16 bg-white/5 border-white/5 rounded-2xl text-white font-bold placeholder:text-slate-600 border-none ring-1 ring-white/5 focus:ring-[#39FF14]/40 focus:ring-2"
                                                        value={formData.companyName}
                                                        onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                                                        required
                                                    />
                                                </div>
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <Label htmlFor="signup-email" className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 ml-1">Work Protocol Email</Label>
                                            <div className="relative">
                                                <Mail className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                                                <Input
                                                    id="signup-email"
                                                    type="email"
                                                    placeholder="talent@enterprise.com"
                                                    className="pl-14 h-16 bg-white/5 border-white/5 rounded-2xl text-white font-bold placeholder:text-slate-600 border-none ring-1 ring-white/5 focus:ring-[#39FF14]/40 focus:ring-2"
                                                    value={formData.email}
                                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                                    required
                                                />
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <Label htmlFor="signup-password" className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 ml-1">Key Encryption</Label>
                                            <div className="relative">
                                                <Lock className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                                                <Input
                                                    id="signup-password"
                                                    type={showPassword ? "text" : "password"}
                                                    placeholder="••••••••"
                                                    className="pl-14 h-16 bg-white/5 border-white/5 rounded-2xl text-white font-bold placeholder:text-slate-600 border-none ring-1 ring-white/5 focus:ring-[#39FF14]/40 focus:ring-2"
                                                    value={formData.password}
                                                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                                    required
                                                />
                                            </div>
                                        </div>

                                        <div className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 px-2 leading-relaxed">
                                            By initializing Recruiter Protocol, you accept our <a href="#" className="text-white hover:text-[#39FF14] underline underline-offset-4">Enterprise Terms</a> & <a href="#" className="text-white hover:text-[#39FF14] underline underline-offset-4">Security Privacy Shield</a>.
                                        </div>

                                        <Button
                                            type="submit"
                                            disabled={loading}
                                            className="w-full h-18 bg-gradient-to-r from-[#39FF14] to-emerald-600 text-white hover:scale-[1.02] active:scale-[0.98] font-black rounded-2xl text-xl shadow-2xl transition-all group mt-6 border-none"
                                        >
                                            {loading ? <Loader2 className="w-7 h-7 animate-spin" /> : (
                                                <span className="flex items-center gap-2">
                                                    Initialize Enterprise Node
                                                    <Sparkles className="w-6 h-6 group-hover:rotate-12 transition-transform" />
                                                </span>
                                            )}
                                        </Button>
                                    </form>
                                </TabsContent>
                            </Tabs>

                            <div className="mt-12 pt-12 border-t border-white/5 text-center">
                                <p className="text-[11px] font-black uppercase tracking-[0.3em] text-slate-500">
                                    Not a Recruiter? {" "}
                                    <Link to="/auth" className="text-[#39FF14] hover:text-[#00C298] transition-colors underline underline-offset-[12px]">
                                        Use Candidate Identity
                                    </Link>
                                </p>
                            </div>
                        </motion.div>
                        
                        <div className="mt-12 flex justify-center gap-10 opacity-20 hover:opacity-50 transition-opacity">
                            <div className="flex items-center gap-2">
                                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                                <span className="text-[10px] font-black uppercase tracking-widest text-white">ISO 27001 SECURE</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                                <span className="text-[10px] font-black uppercase tracking-widest text-white">GDPR READY</span>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
            
            {/* Grain Overlay */}
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] pointer-events-none" />
        </div>
    );
}

