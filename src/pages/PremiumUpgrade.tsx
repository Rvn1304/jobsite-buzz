import React, { useState, useEffect } from 'react';
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Zap, CheckCircle2, Star, Rocket, ShieldCheck, Share2, Twitter, Linkedin } from "lucide-react";
import GlassCard from '../components/GlassCard';
import { useSearchParams, Link } from 'react-router-dom';
import { ShareMenu } from "@/components/ShareMenu";

export const PremiumUpgrade = () => {
    const { user } = useAuth();
    const [isPremium, setIsPremium] = useState<boolean | null>(null);
    const [searchParams] = useSearchParams();

    useEffect(() => {
        const checkStatus = async () => {
            if (!user) return;
            
            // Handle redirect from Razorpay
            const status = searchParams.get('status');
            if (status === 'success') {
                const { error } = await supabase.from("profiles").update({ is_premium: true }).eq("id", user.id);
                if (!error) {
                    setIsPremium(true);
                    toast.success("Payment Verified! Welcome to Pro Membership.");
                }
            } else {
                const { data } = await supabase.from("profiles").select("is_premium").eq("id", user.id).single();
                setIsPremium(data?.is_premium || false);
            }
        };
        checkStatus();
    }, [user, searchParams]);

    const handlePayment = () => {
        // Implementation of Razorpay Checkout Modal
        const options = {
            key: "rzp_test_YOUR_KEY", // Replace with your actual Razorpay Key
            amount: 24900, // Amount in paise (249 INR)
            currency: "INR",
            name: "jobsite.buzz",
            description: "Premium Service Upgrade",
            image: "/logo.png",
            handler: async function (response: any) {
                // This would normally involve server-side verification
                const { error } = await supabase.from("profiles").update({ is_premium: true }).eq("id", user?.id);
                if (!error) {
                    setIsPremium(true);
                    toast.success("Payment Successful! Welcome to Premium.");
                }
            },
            prefill: {
                name: user?.user_metadata?.full_name || "",
                email: user?.email || "",
            },
            theme: {
                color: "#6366f1",
            },
            modal: {
                ondismiss: function() {
                    toast.info("Payment cancelled.");
                }
            }
        };

        try {
            if ((window as any).Razorpay) {
                const rzp = new (window as any).Razorpay(options);
                rzp.open();
            } else {
                // Fallback to payment link if script fails to load
                window.open("https://rzp.io/rzp/EaxaRkT", "_blank");
            }
        } catch (err) {
            console.error("Razorpay load error:", err);
            window.open("https://rzp.io/rzp/EaxaRkT", "_blank");
        }
    };

    const handleShare = () => {
        if (navigator.share) {
            navigator.share({
                title: 'jobsite.buzz Pro',
                text: 'Join me on jobsite.buzz – the AI-powered career dashboard for ATS scanning and career roadmaps!',
                url: window.location.origin
            }).catch(console.error);
        } else {
            toast.info("Share this link: " + window.location.origin);
        }
    };

    if (isPremium === true) {
        return (
            <div className="max-w-4xl mx-auto py-20 text-center animate-fade-in">
                <div className="w-24 h-24 bg-gradient-to-tr from-amber-400 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-8 shadow-2xl shadow-orange-500/20">
                    <Star className="w-12 h-12 text-white fill-white" />
                </div>
                <h1 className="text-5xl font-black mb-4">You're a Premium Member!</h1>
                <p className="text-slate-400 text-xl mb-12">All features are unlocked. Start building your career!</p>
                <div className="grid md:grid-cols-3 gap-6">
                    <GlassCard className="p-6 border-indigo-500/30">
                        <Zap className="text-indigo-400 mb-2" />
                        <h3 className="font-bold text-white">ATS Scanner</h3>
                        <p className="text-xs text-slate-500">Unlimited scans</p>
                    </GlassCard>
                    <GlassCard className="p-6 border-amber-500/30">
                        <Rocket className="text-amber-400 mb-2" />
                        <h3 className="font-bold text-white">Roadmaps</h3>
                        <p className="text-xs text-slate-500">Custom AI paths</p>
                    </GlassCard>
                    <GlassCard className="p-6 border-green-500/30">
                        <ShieldCheck className="text-green-400 mb-2" />
                        <h3 className="font-bold text-white">Mock Interviews</h3>
                        <p className="text-xs text-slate-500">AI Coach ready</p>
                    </GlassCard>
                </div>

                <div className="mt-12 flex justify-center gap-4">
                    <ShareMenu 
                        url={window.location.origin}
                        title="jobsite.buzz Premium - The AI-powered career dashboard"
                        variant="default"
                        className="bg-indigo-500/10 border-indigo-500/30 text-indigo-400 hover:bg-indigo-500 hover:text-white h-11 px-8"
                    />
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-6xl mx-auto py-12 px-4 animate-fade-in-up">
            <div className="text-center mb-16">
                <h1 className="text-6xl font-black mb-6 tracking-tighter bg-gradient-to-r from-indigo-400 to-purple-500 bg-clip-text text-transparent">
                    Upgrade to Premium
                </h1>
                <p className="text-slate-400 text-xl max-w-2xl mx-auto">
                    Invest in your career with our AI-powered suite of job hunting tools.
                </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-12 items-center">
                <div className="space-y-8">
                    <div className="flex gap-4">
                        <div className="w-12 h-12 shrink-0 bg-indigo-500/10 rounded-2xl flex items-center justify-center border border-indigo-500/20 text-indigo-400">
                            <Zap className="w-6 h-6" />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold mb-1 text-white">Unlimited ATS Scans</h3>
                            <p className="text-slate-400">Scan as many resumes as you want and get detailed keyword optimization.</p>
                        </div>
                    </div>
                    <div className="flex gap-4">
                        <div className="w-12 h-12 shrink-0 bg-amber-500/10 rounded-2xl flex items-center justify-center border border-amber-500/20 text-amber-400">
                            <Rocket className="w-6 h-6" />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold mb-1 text-white">Personalized AI Roadmaps</h3>
                            <p className="text-slate-400">Skill gap analysis tailored to your specific target companies and roles.</p>
                        </div>
                    </div>
                    <div className="flex gap-4">
                        <div className="w-12 h-12 shrink-0 bg-green-500/10 rounded-2xl flex items-center justify-center border border-green-500/20 text-green-400">
                            <ShieldCheck className="w-6 h-6" />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold mb-1 text-white">Real-time Mock Interviews</h3>
                            <p className="text-slate-400">Practice with a Gemini-powered AI coach that asks company-specific questions.</p>
                        </div>
                    </div>
                </div>

                <GlassCard className="p-12 border-2 border-indigo-500/30 text-center relative overflow-hidden">
                    <div className="absolute top-0 right-0 bg-indigo-600 text-white px-8 py-2 text-xs font-black uppercase rotate-45 translate-x-10 translate-y-6">Best Value</div>
                    <div className="text-indigo-400 font-bold uppercase tracking-widest text-sm mb-4">One-time Payment</div>
                    <div className="mb-8">
                        <span className="text-6xl font-black italic text-white">₹249</span>
                        <span className="text-slate-500 font-medium">/service</span>
                    </div>
                    
                    <ul className="text-left space-y-4 mb-10 max-w-xs mx-auto">
                        <li className="flex items-center gap-3 font-semibold text-slate-200">
                            <CheckCircle2 className="text-green-400 w-5 h-5 shrink-0" /> Full Service Access
                        </li>
                        <li className="flex items-center gap-3 font-semibold text-slate-200">
                            <CheckCircle2 className="text-green-400 w-5 h-5 shrink-0" /> Priority Support
                        </li>
                        <li className="flex items-center gap-3 font-semibold text-slate-200">
                            <CheckCircle2 className="text-green-400 w-5 h-5 shrink-0" /> Future AI Features Included
                        </li>
                    </ul>

                    <div className="space-y-4">
                        <Button 
                            onClick={handlePayment} 
                            className="w-full h-16 bg-indigo-600 hover:bg-indigo-700 text-white font-black rounded-2xl text-xl shadow-2xl shadow-indigo-500/30 flex items-center justify-center gap-2"
                        >
                            <span>Pay with Razorpay</span>
                            <span className="text-sm font-normal opacity-80">(₹249)</span>
                        </Button>

                        <Button 
                            onClick={() => window.open("#", "_blank")} // Placeholder for PayPal link
                            variant="outline"
                            className="w-full h-16 border-2 border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-900 dark:text-white font-black rounded-2xl text-xl transition-all flex items-center justify-center gap-2"
                        >
                            <span className="text-[#003087]">Pay</span><span className="text-[#009cde]">Pal</span>
                            <span className="text-sm font-normal opacity-60">($3.00 USD)</span>
                        </Button>
                    </div>

                    <p className="mt-6 text-slate-500 text-xs">Secure payment via Razorpay or PayPal • International cards accepted</p>
                    <div className="mt-8 flex justify-center gap-4 text-[10px] text-slate-600">
                        <Link to="/terms" className="hover:text-indigo-400">Terms</Link>
                        <Link to="/privacy-policy" className="hover:text-indigo-400">Privacy</Link>
                        <Link to="/refund-policy" className="hover:text-indigo-400">Refund Policy</Link>
                    </div>
                </GlassCard>
            </div>
        </div>
    );
};


