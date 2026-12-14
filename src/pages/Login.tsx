import { useState, useEffect } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { AuthError } from "@supabase/supabase-js";
import { Loader2, ArrowRight, Github, Mail, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const Login = () => {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const { toast } = useToast();
    const [loading, setLoading] = useState(false);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [role, setRole] = useState<"candidate" | "recruiter">("candidate");
    const [isSignUp, setIsSignUp] = useState(false);

    // Handle role query parameter
    useEffect(() => {
        const roleParam = searchParams.get("role");
        if (roleParam === "recruiter") {
            setRole("recruiter");
        } else if (roleParam === "user" || roleParam === "candidate") {
            setRole("candidate");
        }
    }, [searchParams]);

    const handleAuth = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            if (isSignUp) {
                const { error } = await supabase.auth.signUp({
                    email,
                    password,
                    options: {
                        data: {
                            role: role,
                            full_name: email.split("@")[0],
                        },
                    },
                });
                if (error) throw error;
                toast({
                    title: "Verification email sent",
                    description: "Please check your inbox to confirm your account.",
                });
            } else {
                const { error } = await supabase.auth.signInWithPassword({
                    email,
                    password,
                });
                if (error) throw error;
                toast({
                    title: "Welcome back!",
                    description: "You've successfully signed in.",
                });
                navigate(role === "recruiter" ? "/recruiter-dashboard" : "/dashboard");
            }
        } catch (error: any) {
            console.error("Auth error:", error);
            const authError = error as AuthError;
            toast({
                variant: "destructive",
                title: "Authentication Failed",
                description: authError.message,
            });
        } finally {
            setLoading(false);
        }
    };

    const handleGoogleLogin = async () => {
        setLoading(true);
        try {
            const { error } = await supabase.auth.signInWithOAuth({
                provider: "google",
                options: {
                    queryParams: {
                        access_type: "offline",
                        prompt: "consent",
                    },
                    redirectTo: window.location.origin,
                },
            });
            if (error) throw error;
        } catch (error: any) {
            console.error("Google auth error:", error);
            toast({
                variant: "destructive",
                title: "Google Login Error",
                description: error.message,
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex bg-white font-['Inter']">
            {/* Left Side: Aesthetic Background / Branding */}
            <div className="hidden lg:flex lg:w-1/2 bg-[#001D3D] relative overflow-hidden p-12 flex-col justify-between">
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#39FF14]/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2" />
                
                <div className="relative z-10">
                    <Link to="/" className="flex items-center gap-2 mb-12">
                        <div className="w-10 h-10 rounded-xl bg-[#39FF14] flex items-center justify-center">
                            <ShieldCheck className="w-6 h-6 text-white" />
                        </div>
                        <span className="text-2xl font-black text-white tracking-tight">Antigravity</span>
                    </Link>
                    
                    <div className="max-w-md">
                        <h1 className="text-5xl font-black text-white leading-tight mb-8">
                            Access the world's most <span className="text-[#39FF14]">elite</span> job network.
                        </h1>
                        <p className="text-xl text-slate-400 font-medium leading-relaxed">
                            Join 50,000+ professionals who skipped the application queue.
                        </p>
                    </div>
                </div>

                <div className="relative z-10 flex flex-col gap-6">
                    <div className="flex -space-x-3 overflow-hidden">
                        {[1, 2, 3, 4, 5].map((i) => (
                            <img
                                key={i}
                                className="inline-block h-12 w-12 rounded-full ring-4 ring-[#001D3D]"
                                src={`https://i.pravatar.cc/150?u=${i + 10}`}
                                alt=""
                            />
                        ))}
                        <div className="flex items-center justify-center h-12 w-12 rounded-full bg-[#39FF14] ring-4 ring-[#001D3D] text-xs font-black text-white">
                            +2k
                        </div>
                    </div>
                    <p className="text-white font-bold">Joined this week</p>
                </div>
            </div>

            {/* Right Side: Auth Form */}
            <div className="w-full lg:w-1/2 flex flex-col items-center justify-center p-8 sm:p-12 lg:p-24 bg-white relative">
                <div className="w-full max-w-md space-y-10">
                    <div className="space-y-4">
                        <div className="flex items-center gap-3">
                            <Badge variant="outline" className="border-[#39FF14]/20 text-[#39FF14] bg-[#39FF14]/5 font-black uppercase tracking-widest px-3 py-1">
                                {isSignUp ? "Step 1/1" : "Return to Network"}
                            </Badge>
                        </div>
                        <h2 className="text-4xl font-black text-[#001D3D] tracking-tight">
                            {isSignUp ? "Create your profile" : "Welcome back"}
                        </h2>
                        <p className="text-slate-500 font-medium">
                            {isSignUp ? "Start your journey to a premium remote career." : "Sign in to access your elite job dashboard."}
                        </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <Button 
                            variant="outline" 
                            className={`h-14 rounded-2xl border-slate-200 font-bold transition-all ${role === 'candidate' ? 'bg-[#001D3D] text-white border-transparent' : 'bg-white text-slate-600 hover:bg-slate-50'}`}
                            onClick={() => setRole("candidate")}
                        >
                            Candidate
                        </Button>
                        <Button 
                            variant="outline" 
                            className={`h-14 rounded-2xl border-slate-200 font-bold transition-all ${role === 'recruiter' ? 'bg-[#001D3D] text-white border-transparent' : 'bg-white text-slate-600 hover:bg-slate-50'}`}
                            onClick={() => setRole("recruiter")}
                        >
                            Recruiter
                        </Button>
                    </div>

                    <div className="space-y-6">
                        <Button
                            variant="outline"
                            className="w-full h-16 rounded-2xl border-slate-200 bg-white text-slate-800 font-black hover:bg-slate-50 hover:border-slate-300 transition-all flex items-center justify-center gap-3 shadow-sm shadow-slate-100"
                            onClick={handleGoogleLogin}
                            disabled={loading}
                        >
                            <svg className="w-5 h-5" viewBox="0 0 24 24">
                                <path
                                    fill="#4285F4"
                                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                                />
                                <path
                                    fill="#34A853"
                                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                                />
                                <path
                                    fill="#FBBC05"
                                    d="M5.84 14.1c-.22-.66-.35-1.36-.35-2.1s.13-1.44.35-2.1V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l3.66-2.84z"
                                />
                                <path
                                    fill="#EA4335"
                                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                                />
                            </svg>
                            Continue with Google
                        </Button>

                        <div className="relative">
                            <div className="absolute inset-0 flex items-center">
                                <span className="w-full border-t border-slate-100" />
                            </div>
                            <div className="relative flex justify-center text-xs uppercase">
                                <span className="bg-white px-4 text-slate-400 font-black tracking-widest px-2">OR EMAIL ADDRESS</span>
                            </div>
                        </div>

                        <form onSubmit={handleAuth} className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="email" className="text-slate-800 font-black text-sm uppercase tracking-wider ml-1">Work Email</Label>
                                <Input
                                    id="email"
                                    type="email"
                                    placeholder="your@email.com"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                    className="h-16 rounded-2xl bg-slate-50 border-none focus-visible:ring-2 focus-visible:ring-[#39FF14] text-slate-900 font-bold px-6 text-lg"
                                />
                            </div>
                            <div className="space-y-2">
                                <div className="flex items-center justify-between mb-1">
                                    <Label htmlFor="password" className="text-slate-800 font-black text-sm uppercase tracking-wider ml-1">Password</Label>
                                    {!isSignUp && (
                                        <Link
                                            to="/forgot-password"
                                            className="text-sm text-[#39FF14] font-black hover:underline"
                                        >
                                            Forgot?
                                        </Link>
                                    )}
                                </div>
                                <Input
                                    id="password"
                                    type="password"
                                    placeholder="••••••••"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                    className="h-16 rounded-2xl bg-slate-50 border-none focus-visible:ring-2 focus-visible:ring-[#39FF14] text-slate-900 font-bold px-6 text-lg"
                                />
                            </div>

                            <Button
                                type="submit"
                                className="w-full h-16 rounded-2xl bg-[#39FF14] hover:bg-[#008f70] text-white font-black text-lg transition-all shadow-xl shadow-[#39FF14]/20 mt-4"
                                disabled={loading}
                            >
                                {loading ? (
                                    <Loader2 className="mr-2 h-6 w-6 animate-spin" />
                                ) : (
                                    <span className="flex items-center gap-2">
                                        {isSignUp ? "Get Early Access" : "Sign In to Dashboard"}
                                        <ArrowRight className="w-5 h-5" />
                                    </span>
                                )}
                            </Button>
                        </form>
                    </div>

                    <div className="text-center">
                        <p className="text-slate-500 font-bold">
                            {isSignUp ? "Deep in the network already?" : "Not invited yet?"}{" "}
                            <button
                                onClick={() => setIsSignUp(!isSignUp)}
                                className="text-[#39FF14] hover:underline font-black focus:outline-none"
                            >
                                {isSignUp ? "Sign In" : "Request Access"}
                            </button>
                        </p>
                    </div>
                    
                    <div className="pt-8 border-t border-slate-50 flex items-center justify-between opacity-50 grayscale hover:grayscale-0 transition-all">
                        <ShieldCheck className="w-8 h-8 text-slate-300" />
                        <span className="text-slate-400 font-bold text-xs uppercase tracking-widest">Encrypted & Secure</span>
                        <div className="flex gap-4">
                            <Mail className="w-5 h-5 text-slate-300" />
                            <Github className="w-5 h-5 text-slate-300" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
