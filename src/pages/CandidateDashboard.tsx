import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { supabase } from '@/integrations/supabase/client';
import { useNavigate, useLocation, Outlet, Link } from 'react-router-dom';
import OnboardingFlow from '@/components/onboarding/OnboardingFlow';
import {
    ChevronRight,
    Command,
    Bell,
    Search,
    UserCircle,
    LayoutDashboard,
    Home,
    Shield,
    LogOut,
    Briefcase,
    Sparkles,
    Zap,
    Clock,
    Settings
} from 'lucide-react';
import {
    SidebarInset,
    SidebarProvider,
    SidebarTrigger,
} from "@/components/Sidebar";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Toaster } from "@/components/ui/toaster";
import { Badge } from "@/components/ui/badge";
import AppSidebar from '@/components/AppSidebar';
import { useAuthContext } from '@/contexts/AuthContext';

export const CandidateDashboard: React.FC = () => {
    const { user, loading: authLoading } = useAuthContext();
    const navigate = useNavigate();
    const location = useLocation();
    const [showOnboarding, setShowOnboarding] = useState(false);

    useEffect(() => {
        const checkProfile = async () => {
            if (!user) return;
            try {
                const { data, error } = await supabase
                    .from('profiles_candidate')
                    .select('id')
                    .eq('id', user.id)
                    .maybeSingle();

                if (error) throw error;
                if (!data) setShowOnboarding(true);
            } catch (error) {
                console.error("Error checking profile:", error);
            }
        };
        checkProfile();
    }, [user]);

    const handleSignOut = async () => {
        try {
            await supabase.auth.signOut();
            navigate('/');
        } catch (error) {
            console.error('Error signing out:', error);
        }
    };

    return (
        <SidebarProvider>
            <div className="flex h-screen w-full bg-[#020617] text-slate-100 overflow-hidden relative font-sans selection:bg-primary/30">
                <Helmet>
                  <title>Candidate Command | jobsite.buzz</title>
                </Helmet>

                {/* Immersive Background System */}
                <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
                    <div className="absolute top-[-15%] right-[5%] w-[600px] h-[600px] bg-primary/15 rounded-full blur-[140px] animate-pulse" />
                    <div className="absolute bottom-[0%] left-[0%] w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px]" />
                    <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none" />
                </div>

                <AppSidebar role="candidate" />

                {/* Main Content Area */}
                <SidebarInset className="bg-transparent border-none relative z-10 flex flex-col">
                    <div className="flex flex-col h-full">
                        {/* High-End Global Header */}
                        <header className="h-24 px-10 border-b border-white/5 bg-[#020617]/50 backdrop-blur-3xl flex items-center justify-between">
                            <div className="flex items-center gap-6">
                                <SidebarTrigger className="text-slate-400 hover:text-white transition-colors bg-white/5 p-3 rounded-2xl border border-white/5 hover:border-white/10" />
                                <div className="flex flex-col">
                                    <div className="flex items-center gap-2 mb-1 text-white">
                                        <h1 className="text-xl font-black tracking-tighter">Candidate Workspace</h1>
                                        <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20 font-black text-[9px] h-5 rounded-md px-1.5 flex items-center gap-1">
                                            <Zap className="w-2.5 h-2.5 fill-primary" />
                                            PRO MODE
                                        </Badge>
                                    </div>
                                    <div className="flex items-center gap-3 text-slate-500">
                                        <div className="flex items-center gap-1.5">
                                            <Clock className="w-3 h-3" />
                                            <span className="text-[10px] font-black uppercase tracking-widest">Live Evolution</span>
                                        </div>
                                        <span className="w-1 h-1 bg-white/10 rounded-full" />
                                        <span className="text-[10px] font-black uppercase tracking-widest text-primary">System Balanced</span>
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-center gap-6">
                                {/* Activity Notifications */}
                                <div className="flex items-center gap-2 bg-white/5 p-1.5 rounded-2xl border border-white/5">
                                    <Button variant="ghost" size="icon" className="text-slate-400 hover:text-white hover:bg-white/10 rounded-xl relative h-10 w-10">
                                        <Bell className="h-5 w-5" />
                                        <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-primary rounded-full border-2 border-[#020617]" />
                                    </Button>
                                    <Button variant="ghost" size="icon" className="text-slate-400 hover:text-white hover:bg-white/10 rounded-xl h-10 w-10">
                                        <Search className="h-5 w-5" />
                                    </Button>
                                </div>
                                
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button variant="ghost" className="p-1 px-2.5 hover:bg-white/10 rounded-2xl gap-4 border border-transparent hover:border-white/5 transition-all h-14">
                                            <div className="text-right hidden xl:block">
                                                <div className="text-xs font-black tracking-tighter text-white mb-0.5">{user?.email?.split('@')[0]}</div>
                                                <div className="text-[10px] font-black uppercase tracking-widest text-slate-500">Candidate ID</div>
                                            </div>
                                            <Avatar className="h-10 w-10 border-2 border-primary/20 shadow-lg shadow-primary/5 ring-4 ring-[#020617]">
                                                <AvatarImage src={user.user_metadata?.avatar_url} />
                                                <AvatarFallback className="bg-gradient-to-br from-blue-400 to-primary text-white font-black uppercase text-sm">
                                                    {user?.email?.substring(0, 2)}
                                                </AvatarFallback>
                                            </Avatar>
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent align="end" className="w-72 bg-[#020617]/95 backdrop-blur-3xl border-white/10 text-slate-200 mt-4 p-3 rounded-[28px] shadow-2xl">
                                        <div className="px-4 py-4 mb-2 bg-white/5 rounded-2xl border border-white/5">
                                            <div className="text-[10px] font-black uppercase tracking-[0.2em] text-primary mb-1">Authenticated Account</div>
                                            <div className="font-bold text-sm truncate">{user?.email}</div>
                                        </div>
                                        
                                        <DropdownMenuSeparator className="bg-white/5 mb-2" />
                                        
                                        <DropdownMenuItem className="rounded-xl py-3 px-4 focus:bg-primary/20 focus:text-white transition-all gap-4 cursor-pointer mb-1" onClick={() => navigate('/candidate/dashboard')}>
                                            <div className="bg-primary/10 p-2 rounded-lg">
                                                <LayoutDashboard className="h-4 w-4 text-primary" />
                                            </div>
                                            <span className="font-bold text-sm">Main Dashboard</span>
                                        </DropdownMenuItem>
                                        
                                        <DropdownMenuItem className="rounded-xl py-3 px-4 focus:bg-white/10 focus:text-white transition-all gap-4 cursor-pointer mb-1" onClick={() => navigate('/candidate/jobs')}>
                                            <div className="bg-slate-500/10 p-2 rounded-lg">
                                                <Briefcase className="h-4 w-4 text-slate-400" />
                                            </div>
                                            <span className="font-bold text-sm">Global Job Search</span>
                                        </DropdownMenuItem>

                                        <DropdownMenuItem className="rounded-xl py-3 px-4 focus:bg-white/10 focus:text-white transition-all gap-4 cursor-pointer mb-1" onClick={() => navigate('/upgrade')}>
                                            <div className="bg-primary/10 p-2 rounded-lg">
                                                <Shield className="h-4 w-4 text-primary" />
                                            </div>
                                            <span className="font-bold text-sm">Pro Membership</span>
                                        </DropdownMenuItem>

                                        <DropdownMenuSeparator className="bg-white/5 my-2" />
                                        
                                        <DropdownMenuItem className="rounded-xl py-4 px-4 focus:bg-red-500/10 text-red-400 focus:text-red-300 transition-all gap-4 cursor-pointer" onClick={handleSignOut}>
                                            <div className="bg-red-500/10 p-2 rounded-lg">
                                                <LogOut className="h-4 w-4" />
                                            </div>
                                            <span className="font-black text-sm uppercase tracking-widest">Terminate Session</span>
                                        </DropdownMenuItem>
                                    </DropdownMenuContent>
                                </DropdownMenu>
                            </div>
                        </header>

                        <main className="flex-1 overflow-y-auto custom-scrollbar p-10 bg-[#020617]/20">
                            <div className="max-w-[1600px] mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700">
                                <Outlet />
                            </div>
                        </main>
                    </div>
                </SidebarInset>

                {showOnboarding && user && <OnboardingFlow userId={user.id} email={user.email || ''} role="candidate" onComplete={() => setShowOnboarding(false)} />}
                <Toaster />
            </div>
        </SidebarProvider>
    );
};

