import React, { useState, useEffect } from 'react';
import GlassCard from './GlassCard';
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { toast } from "sonner";
import { Zap, CheckCircle2, Trophy, Video } from "lucide-react";
import { Button } from "@/components/ui/button";

import { useNavigate } from "react-router-dom";

const InterviewPrep = () => {
    const navigate = useNavigate();
    const { user } = useAuth();
    const [isPremium, setIsPremium] = useState<boolean | null>(null);
    const [activeCategory, setActiveCategory] = useState('All');
    const [selectedInterview, setSelectedInterview] = useState<any | null>(null);

    const categories = ['All', 'Tech', 'Product', 'Data', 'Design', 'Marketing', 'Sales'];

    const mockInterviews = [
        { id: 1, company: 'Google', role: 'Frontend Engineer', logo: 'G', color: '#DB4437', difficulty: 'Hard', preps: '1.2k', salary: '₹25L - ₹60L' },
        { id: 2, company: 'Amazon', role: 'SDE II', logo: 'A', color: '#FF9900', difficulty: 'Hard', preps: '850', salary: '₹30L - ₹55L' },
        { id: 3, company: 'Microsoft', role: 'Full Stack Dev', logo: 'M', color: '#F25022', difficulty: 'Medium', preps: '900', salary: '₹22L - ₹50L' },
        { id: 4, company: 'Flipkart', role: 'Backend Engineer', logo: 'F', color: '#2874F0', difficulty: 'Hard', preps: '500', salary: '₹20L - ₹45L' },
        { id: 5, company: 'Spotify', role: 'Product Designer', logo: 'S', color: '#1DB954', difficulty: 'Medium', preps: '300', salary: '₹18L - ₹40L' },
        { id: 6, company: 'Netflix', role: 'Senior React Dev', logo: 'N', color: '#E50914', difficulty: 'Hard', preps: '1.5k', salary: '₹40L - ₹80L' },
        { id: 7, company: 'Uber', role: 'System Design', logo: 'U', color: '#000000', difficulty: 'Hard', preps: '700', salary: '₹35L - ₹70L' },
        { id: 8, company: 'Swiggy', role: 'Android Dev', logo: 'S', color: '#FC8019', difficulty: 'Medium', preps: '400', salary: '₹15L - ₹35L' },
    ];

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

    const handleStartInterview = (item: any) => {
        if (!user) {
            toast.error("Login Required", { description: "Please login to start a mock interview." });
            navigate("/login");
            return;
        }
        if (!isPremium) {
            toast.error("Premium Access Required", { description: "This feature is only available for Pro members." });
            return;
        }
        setSelectedInterview(item);
    };

    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            {/* Hero Section */}
            <div className="text-center mb-12">
                <span className="inline-flex items-center gap-2 bg-green-500/20 text-green-400 px-4 py-1.5 rounded-full text-xs font-black tracking-widest uppercase mb-6 border border-green-500/30">
                    <Video className="w-4 h-4" /> AI POWERED COACH 🤖
                </span>
                <h1 className="text-5xl font-black mb-4 tracking-tight">Master Your Next Interview</h1>
                <p className="text-slate-400 text-lg max-w-2xl mx-auto leading-relaxed">
                    Practice real interview questions from top companies with our AI Coach. Get instant feedback and improve your score.
                </p>
            </div>

            {/* Premium Overlay for non-premium users */}
            {!user ? (
                <div className="max-w-3xl mx-auto bg-gradient-to-br from-slate-900 to-slate-800 border border-white/10 rounded-[32px] p-12 text-center shadow-2xl backdrop-blur-xl mb-12 relative overflow-hidden group">
                    <h2 className="text-4xl font-black mb-4">Login to Practice</h2>
                    <p className="text-slate-300 text-lg mb-10 max-w-xl mx-auto">
                        Join jobsite.buzz to access AI-driven mock interviews and track your progress.
                    </p>
                    <Button onClick={() => navigate("/login")} size="lg" className="h-16 px-12 bg-[#39FF14] hover:bg-[#39FF14]/90 text-black font-black rounded-2xl text-xl shadow-xl shadow-[#39FF14]/20 border-none">
                        Login to Continue
                    </Button>
                </div>
            ) : !isPremium && (
                <div className="max-w-3xl mx-auto bg-gradient-to-br from-indigo-900/40 to-purple-900/40 border border-white/10 rounded-[32px] p-12 text-center shadow-2xl backdrop-blur-xl mb-12 relative overflow-hidden group">
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-indigo-500 to-transparent"></div>
                    <div className="inline-flex items-center gap-2 bg-indigo-500/20 text-indigo-300 px-4 py-1.5 rounded-full text-xs font-black tracking-widest uppercase mb-6">
                        <Zap className="w-4 h-4 fill-indigo-400" /> Premium Feature
                    </div>
                    <h2 className="text-4xl font-black mb-4">Unlock All Mock Interviews</h2>
                    <p className="text-slate-300 text-lg mb-10 max-w-xl mx-auto">
                        Get unlimited access to AI-conducted interviews for 500+ top companies including Google, Amazon, and Microsoft.
                    </p>
                    
                    <div className="grid sm:grid-cols-2 gap-4 mb-10 text-left max-w-lg mx-auto">
                        <div className="flex items-center gap-3 p-4 bg-white/5 rounded-2xl border border-white/10">
                            <Trophy className="text-amber-400 w-5 h-5" />
                            <span className="text-sm font-semibold text-slate-200">Personalized Feedback</span>
                        </div>
                        <div className="flex items-center gap-3 p-4 bg-white/5 rounded-2xl border border-white/10">
                            <CheckCircle2 className="text-indigo-400 w-5 h-5" />
                            <span className="text-sm font-semibold text-slate-200">Realistic Company Questions</span>
                        </div>
                    </div>

                    <Button onClick={handleUpgrade} size="lg" className="h-16 px-12 bg-indigo-600 hover:bg-indigo-700 text-white font-black rounded-2xl text-xl shadow-xl shadow-indigo-500/40 transition-all hover:scale-105 active:scale-95">
                        Unlock for ₹249
                    </Button>
                </div>
            )}

            <div className={`${(!user || !isPremium) ? 'opacity-20 pointer-events-none blur-sm grayscale select-none' : ''}`}>
                <div className="flex gap-4 overflow-x-auto pb-6 mb-8 justify-center scrollbar-hide">
                    {categories.map(cat => (
                        <button
                            key={cat}
                            onClick={() => setActiveCategory(cat)}
                            className={`px-6 py-2 rounded-full font-bold transition-all whitespace-nowrap ${
                                activeCategory === cat 
                                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/30' 
                                : 'bg-white/5 text-slate-400 border border-white/10 hover:bg-white/10'
                            }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {mockInterviews.map((item) => (
                        <GlassCard 
                            key={item.id}
                            className="p-6 cursor-pointer border-white/5 hover:border-indigo-500/50 transition-all hover:-translate-y-1 group"
                            onClick={() => handleStartInterview(item)}
                        >
                            <div className="flex justify-between items-start mb-4">
                                <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center font-black text-2xl" style={{ color: item.color }}>
                                    {item.logo}
                                </div>
                                <span className="bg-white/10 px-3 py-1 rounded-full text-[10px] font-black uppercase text-slate-400">
                                    {item.difficulty}
                                </span>
                            </div>

                            <h4 className="text-lg font-bold text-white group-hover:text-indigo-400 transition-colors">{item.role}</h4>
                            <p className="text-slate-500 text-sm mb-4">{item.company} • {item.preps} Preps</p>

                            <div className="pt-4 border-t border-white/5 flex justify-between items-center">
                                <span className="text-indigo-400 font-bold text-sm tracking-tight">{item.salary}</span>
                                <span className="text-amber-400 font-bold text-xs uppercase tracking-widest">Locked</span>
                            </div>
                        </GlassCard>
                    ))}
                </div>
            </div>

            {/* Selection Modal */}
            {selectedInterview && isPremium && (
                <div className="fixed inset-0 bg-black/90 backdrop-blur-xl z-[2000] flex items-center justify-center p-4">
                    <GlassCard className="max-w-lg w-full p-8 text-center animate-zoom-in">
                        <div className="w-20 h-20 bg-indigo-500/20 rounded-3xl flex items-center justify-center mx-auto mb-6">
                            <Video className="w-10 h-10 text-indigo-400" />
                        </div>
                        <h2 className="text-3xl font-black mb-4">Start Mock Interview</h2>
                        <p className="text-slate-400 mb-8">
                            Get ready for a 15-minute AI-powered interview for <strong>{selectedInterview.role}</strong> at <strong>{selectedInterview.company}</strong>.
                        </p>
                        
                        <div className="flex flex-col gap-4">
                            <Button 
                                onClick={() => toast.info("Initializing AI Coach Interface...")}
                                className="h-14 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-lg"
                            >
                                🚀 Launch AI Coach
                            </Button>
                            <button 
                                onClick={() => setSelectedInterview(null)}
                                className="text-slate-500 hover:text-white transition-colors text-sm font-medium"
                            >
                                Not now, I need more prep
                            </button>
                        </div>
                    </GlassCard>
                </div>
            )}
        </div>
    );
};

export default InterviewPrep;
