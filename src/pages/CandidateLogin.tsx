import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Helmet } from "react-helmet-async";
import { 
    Mail, 
    Lock, 
    User, 
    ArrowLeft, 
    Briefcase, 
    Sparkles, 
    ChevronRight, 
    Loader2, 
    Eye, 
    EyeOff,
    CheckCircle2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import Navbar from "@/components/Navbar";
import Background3D from "@/components/Background3D";
import { useAuth } from "@/hooks/useAuth";

export function CandidateLogin() {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [formData, setFormData] = useState({
        email: "",
        password: "",
        fullName: "",
    });

    const { user, profile, loading: authLoading } = useAuth();

    useEffect(() => {
        if (!authLoading && user && profile) {
            const dashPath = profile.role === "recruiter" ? "/recruiter-dashboard" : "/candidate/dashboard";
            navigate(dashPath);
        }
    }, [authLoading, user, profile, navigate]);

    const handleGoogleLogin = async () => {
        try {
            // Save intended role to localStorage so we can retrieve it after redirect
            localStorage.setItem("intended_role", "user");
            
            const { error } = await supabase.auth.signInWithOAuth({
                provider: "google",
                options: {
                    redirectTo: window.location.origin + "/candidate/login",
                    queryParams: {
                        access_type: 'offline',
                        prompt: 'consent',
                    }
                },
            });
            if (error) throw error;
        } catch (error: any) {
            toast.error(error.message || "Google authentication failed.");
        }
    };

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            const { error } = await supabase.auth.signInWithPassword({
                email: formData.email,
                password: formData.password,
            });
            if (error) throw error;
            
            toast.success("Authentication successful. Welcome to the command center.");
            setTimeout(() => navigate("/candidate/dashboard"), 1000);
        } catch (error: any) {
            toast.error(error.message || "Identity verification failed.");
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
                        role: 'user',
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
                    role: 'user',
                });
                
                await supabase.from('user_roles').upsert({
                    user_id: data.user.id,
                    role: 'candidate',
                });
            }

            toast.success("Protocol initialized. Account created successfully.");
            setTimeout(() => navigate("/candidate/dashboard"), 1000);
        } catch (error: any) {
            toast.error(error.message || "Account initialization failed.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#020617] text-white flex flex-col relative overflow-hidden">
            <Helmet>
                <title>Candidate Identity | jobsite.buzz</title>
            </Helmet>
            
            <Background3D />
            <Navbar />

            <div className="flex-1 flex items-center justify-center p-6 pt-32 pb-20 z-10">
                <div className="w-full max-w-md">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: "circOut" }}
                    >
                        <div className="text-center mb-12">
                            <motion.div 
                                initial={{ scale: 0.8, rotate: -10 }}
                                animate={{ scale: 1, rotate: 0 }}
                                className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-primary/20 to-blue-600/10 rounded-[32px] mb-8 border border-white/10 shadow-2xl relative group"
                            >
                                <div className="absolute inset-0 bg-primary/20 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
                                <Briefcase className="w-10 h-10 text-primary relative z-10" />
                            </motion.div>
                            <h1 className="text-5xl font-black tracking-tighter mb-4">Candidate <span className="text-primary italic">Protocol.</span></h1>
                            <p className="text-slate-400 font-medium text-lg">Secure your career nodes. Index your global profile.</p>
                        </div>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                            className="bg-white/5 backdrop-blur-3xl rounded-[48px] p-10 border border-white/5 shadow-[0_40px_100px_rgba(0,0,0,0.5)] relative overflow-hidden"
                        >
                            <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
                            
                            <Tabs defaultValue="login" className="w-full relative z-10">
                                <TabsList className="grid w-full grid-cols-2 mb-10 bg-white/5 p-1.5 rounded-2xl border border-white/5">
                                    <TabsTrigger value="login" className="rounded-xl data-[state=active]:bg-white data-[state=active]:text-black font-black uppercase text-[10px] tracking-widest transition-all">Sign In</TabsTrigger>
                                    <TabsTrigger value="signup" className="rounded-xl data-[state=active]:bg-white data-[state=active]:text-black font-black uppercase text-[10px] tracking-widest transition-all">Join Network</TabsTrigger>
                                </TabsList>

                                <TabsContent value="login" className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                                    <form onSubmit={handleLogin} className="space-y-6">
                                        <div className="space-y-2">
                                            <Label htmlFor="email" className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 ml-1">Identity Email</Label>
                                            <div className="relative">
                                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                                                <Input
                                                    id="email"
                                                    type="email"
                                                    placeholder="you@global.stack"
                                                    className="pl-12 h-14 bg-white/5 border-white/5 rounded-2xl text-white font-bold placeholder:text-slate-600 focus:bg-white/10 transition-all border-none ring-1 ring-white/5 focus:ring-primary/40 focus:ring-2"
                                                    value={formData.email}
                                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                                    required
                                                />
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <div className="flex justify-between items-center px-1">
                                                <Label htmlFor="password" className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">Security Key</Label>
                                                <Link to="/forgot-password" title="Initialize security relay" className="text-[10px] font-black uppercase tracking-widest text-primary hover:text-primary/80 transition-colors">Lost Access?</Link>
                                            </div>
                                            <div className="relative">
                                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                                                <Input
                                                    id="password"
                                                    type={showPassword ? "text" : "password"}
                                                    placeholder="••••••••"
                                                    className="pl-12 pr-12 h-14 bg-white/5 border-white/5 rounded-2xl text-white font-bold placeholder:text-slate-600 border-none ring-1 ring-white/5 focus:ring-primary/40 focus:ring-2"
                                                    value={formData.password}
                                                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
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

                                        <div className="flex items-center justify-between text-sm px-1">
                                            <label className="flex items-center gap-2 cursor-pointer group">
                                                <div className="w-4 h-4 rounded border border-white/20 bg-white/5 flex items-center justify-center group-hover:border-primary/50 transition-colors">
                                                    <input type="checkbox" className="sr-only" />
                                                    <div className="w-2 h-2 rounded-sm bg-primary opacity-0 group-hover:opacity-20 transition-opacity" />
                                                </div>
                                                <span className="text-[10px] font-black uppercase tracking-widest text-slate-500 group-hover:text-slate-400">Persistent Session</span>
                                            </label>
                                        </div>

                                        <Button
                                            type="submit"
                                            disabled={loading}
                                            className="w-full h-16 bg-white text-black hover:bg-slate-100 font-black rounded-2xl text-lg shadow-2xl transition-all hover:scale-[1.02] active:scale-[0.98] group mt-4 border-none"
                                        >
                                            {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : (
                                                <span className="flex items-center gap-2">
                                                    Authenticate Profile
                                                    <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                                </span>
                                            )}
                                        </Button>
                                    </form>
                                </TabsContent>

                                <TabsContent value="signup" className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                                    <form onSubmit={handleSignup} className="space-y-6">
                                        <div className="space-y-2">
                                            <Label htmlFor="fullName" className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 ml-1">Full Legal Name</Label>
                                            <div className="relative">
                                                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                                                <Input
                                                    id="fullName"
                                                    type="text"
                                                    placeholder="Julian Voss"
                                                    className="pl-12 h-14 bg-white/5 border-white/5 rounded-2xl text-white font-bold placeholder:text-slate-600 border-none ring-1 ring-white/5 focus:ring-primary/40 focus:ring-2"
                                                    value={formData.fullName}
                                                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                                                    required
                                                />
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <Label htmlFor="signup-email" className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 ml-1">Broadcast Email</Label>
                                            <div className="relative">
                                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                                                <Input
                                                    id="signup-email"
                                                    type="email"
                                                    placeholder="identity@vault.com"
                                                    className="pl-12 h-14 bg-white/5 border-white/5 rounded-2xl text-white font-bold placeholder:text-slate-600 border-none ring-1 ring-white/5 focus:ring-primary/40 focus:ring-2"
                                                    value={formData.email}
                                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                                    required
                                                />
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <Label htmlFor="signup-password" className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 ml-1">Key Encryption</Label>
                                            <div className="relative">
                                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                                                <Input
                                                    id="signup-password"
                                                    type={showPassword ? "text" : "password"}
                                                    placeholder="••••••••"
                                                    className="pl-12 h-14 bg-white/5 border-white/5 rounded-2xl text-white font-bold placeholder:text-slate-600 border-none ring-1 ring-white/5 focus:ring-primary/40 focus:ring-2"
                                                    value={formData.password}
                                                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                                    required
                                                />
                                            </div>
                                        </div>

                                        <div className="text-[10px] font-black uppercase tracking-widest text-slate-500 px-1 leading-relaxed">
                                            By deploying this profile, you agree to the{" "}
                                            <Link to="/terms" className="text-primary hover:text-primary/80 underline underline-offset-4">Terms of Engagement</Link>{" "}
                                            and{" "}
                                            <Link to="/privacy" className="text-primary hover:text-primary/80 underline underline-offset-4">Privacy Protocols</Link>.
                                        </div>

                                        <Button
                                            type="submit"
                                            disabled={loading}
                                            className="w-full h-16 bg-gradient-to-r from-primary to-emerald-600 text-white hover:scale-[1.02] active:scale-[0.98] font-black rounded-[20px] text-lg shadow-2xl transition-all group mt-4 border-none"
                                        >
                                            {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : (
                                                <span className="flex items-center gap-2">
                                                    Initialize Node
                                                    <Sparkles className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                                                </span>
                                            )}
                                        </Button>
                                    </form>
                                </TabsContent>
                            </Tabs>

                            <div className="relative my-8">
                                <div className="absolute inset-0 flex items-center">
                                    <div className="w-full border-t border-white/5"></div>
                                </div>
                                <div className="relative flex justify-center text-[10px] font-black uppercase tracking-[0.3em]">
                                    <span className="bg-[#020617] px-4 text-slate-500">Neural Sync</span>
                                </div>
                            </div>

                            <Button 
                                type="button" 
                                variant="outline" 
                                className="w-full h-14 bg-white/5 border-white/10 hover:bg-white/10 text-white font-bold rounded-2xl transition-all gap-3"
                                onClick={handleGoogleLogin}
                                disabled={loading || authLoading}
                            >
                                <svg className="w-5 h-5" viewBox="0 0 24 24">
                                    <path
                                        fill="currentColor"
                                        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                                    />
                                    <path
                                        fill="currentColor"
                                        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-1 .67-2.28 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                                    />
                                    <path
                                        fill="currentColor"
                                        d="M5.84 14.09c-.22-.67-.35-1.39-.35-2.09s.13-1.42.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"
                                    />
                                    <path
                                        fill="currentColor"
                                        d="M12 5.38c1.62 0 3.06.56 4.21 1.66l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                                    />
                                </svg>
                                Continue with Google
                            </Button>

                            <div className="mt-10 pt-10 border-t border-white/5 text-center">
                                <p className="text-[11px] font-black uppercase tracking-[0.3em] text-slate-500">
                                    Managing a team? {" "}
                                    <Link to="/recruiter/login" className="text-primary hover:text-primary/80 transition-colors underline underline-offset-8">
                                        Access Recruiter Hub
                                    </Link>
                                </p>
                            </div>
                        </motion.div>
                        
                        <div className="mt-12 flex justify-center gap-10 opacity-20 hover:opacity-50 transition-opacity">
                            <div className="flex items-center gap-2">
                                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                                <span className="text-[10px] font-black uppercase tracking-widest text-white">SSL Secured</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                                <span className="text-[10px] font-black uppercase tracking-widest text-white">AES-256 Vault</span>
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

