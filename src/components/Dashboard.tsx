import React, { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuthContext } from '@/contexts/AuthContext';
import { useNavigate, useLocation, Outlet } from 'react-router-dom';


import Footer from './Footer';
import { RecruiterLanding } from '../pages/RecruiterLanding';

import OnboardingFlow from './onboarding/OnboardingFlow';

import {
    AlertDialog, AlertDialogTrigger, AlertDialogContent,
    AlertDialogHeader, AlertDialogFooter, AlertDialogTitle,
    AlertDialogDescription, AlertDialogAction, AlertDialogCancel
} from "@/components/ui/alert-dialog";
import {
    CommandDialog, CommandInput, CommandList, CommandEmpty,
    CommandGroup, CommandItem, CommandShortcut, CommandSeparator
} from "@/components/ui/command";
import { Toaster, toast } from "@/components/ui/toaster";
import { User } from '@supabase/supabase-js';

interface DashboardProps {
    user: User;
    userRole: 'candidate' | 'recruiter' | null;
    setUserRole: (role: 'candidate' | 'recruiter' | null) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ user, userRole, setUserRole }) => {
    const navigate = useNavigate();
    const location = useLocation();
    const [isCommandOpen, setIsCommandOpen] = useState<boolean>(false);
    const [showOnboarding, setShowOnboarding] = useState(false);
    const [checkingProfile, setCheckingProfile] = useState(true);

    useEffect(() => {
        const checkProfile = async () => {
            if (!user || !userRole) {
                setCheckingProfile(false);
                return;
            }

            setCheckingProfile(true);
            try {
                const table = userRole === 'candidate' ? 'profiles_candidate' : 'profiles_recruiter';
                const { data, error } = await supabase
                    .from(table)
                    .select('id')
                    .eq('id', user.id)
                    .maybeSingle(); // Use maybeSingle to avoid 406 error if not found

                if (error) throw error;

                // If no profile data found, show onboarding
                if (!data) {
                    setShowOnboarding(true);
                } else {
                    setShowOnboarding(false);
                }
            } catch (error) {
                console.error("Error checking profile:", error);
                // Fallback: If error (e.g. table doesn't exist yet but user is logged in), show dashboard to avoid lockout
                // But ideally we show onboarding. Let's assume table exists.
            } finally {
                setCheckingProfile(false);
            }
        };

        checkProfile();
    }, [user, userRole]);

    const handleOnboardingComplete = () => {
        setShowOnboarding(false);
        // Maybe refresh dashboard data here
    };

    const { signOut } = useAuthContext();

    const handleSignOut = async () => {
        try {
            await signOut();
            navigate('/');
        } catch (error) {
            console.error('Error signing out:', error);
        }
    };

    const navBtnStyle = (path: string): React.CSSProperties => {
        // Simple active check: if current pathname includes the path
        const isActive = location.pathname.includes(path) || (path === '/dashboard' && location.pathname === '/dashboard');

        return {
            background: isActive ? '#4ade80' : 'transparent',
            color: isActive ? '#064e3b' : 'white',
            border: '1px solid rgba(255,255,255,0.2)',
            padding: '0.8em 1.2em',
            borderRadius: '8px',
            cursor: 'pointer',
            fontWeight: isActive ? 'bold' : 'normal',
            transition: 'all 0.3s'
        };
    };

    return (
        <div className="app-container">
            {showOnboarding && userRole && (
                <OnboardingFlow
                    userId={user.id}
                    email={user.email || ''}
                    role={userRole}
                    onComplete={handleOnboardingComplete}
                />
            )}
            <header style={{ marginBottom: '2rem', textAlign: 'center' }}>
                <h1
                    onClick={() => navigate('/dashboard')}
                    style={{ fontSize: '3rem', background: 'linear-gradient(to right, #667eea, #764ba2)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', cursor: 'pointer' }}
                >
                    jobsite.buzz
                </h1>
                <p>Elevate your career with AI-powered insights and opportunities.</p>

                <div style={{ marginTop: '1.5rem', display: 'flex', justifyContent: 'center' }}>
                    <button
                        onClick={() => setIsCommandOpen(true)}
                        style={{
                            background: 'rgba(255, 255, 255, 0.05)',
                            border: '1px solid rgba(255, 255, 255, 0.1)',
                            borderRadius: '12px',
                            padding: '0.6rem 1.2rem',
                            color: '#94a3b8',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '1rem',
                            cursor: 'pointer',
                            fontSize: '0.9rem',
                            width: '100%',
                            maxWidth: '400px',
                            transition: 'all 0.2s'
                        }}
                        onMouseOver={e => e.currentTarget.style.background = 'rgba(255, 255, 255, 0.08)'}
                        onMouseOut={e => e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)'}
                    >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></svg>
                        <span>Search features...</span>
                        <span style={{ marginLeft: 'auto', fontSize: '0.7rem', opacity: 0.5, border: '1px solid currentColor', padding: '1px 4px', borderRadius: '4px' }}>⌘K</span>
                    </button>
                </div>

                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', alignItems: 'center', marginTop: '1rem' }}>
                    <span style={{
                        background: userRole === 'recruiter' ? '#6366f1' : '#1F8268',
                        padding: '0.4rem 0.8rem',
                        borderRadius: '12px',
                        fontSize: '0.8rem',
                        fontWeight: 'bold',
                        display: 'flex', alignItems: 'center', gap: '5px'
                    }}>
                        {userRole === 'recruiter' ? '💼 Recruiter Mode' : '👤 Candidate View'}
                    </span>

                    <AlertDialog>
                        <AlertDialogTrigger asChild>
                            <button
                                style={{
                                    background: 'rgba(255, 255, 255, 0.1)',
                                    border: '1px solid rgba(255, 255, 255, 0.2)',
                                    color: 'white',
                                    padding: '0.5rem 1rem',
                                    borderRadius: '20px',
                                    cursor: 'pointer',
                                    fontSize: '0.8rem'
                                }}
                            >
                                Sign Out
                            </button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                            <AlertDialogHeader>
                                <AlertDialogTitle>Are you sure you want to sign out?</AlertDialogTitle>
                                <AlertDialogDescription>
                                    You will need to sign back in to access your profile, saved jobs, and AI insights.
                                </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction onClick={handleSignOut} style={{ background: '#ef4444' }}>
                                    Sign Out
                                </AlertDialogAction>
                            </AlertDialogFooter>
                        </AlertDialogContent>
                    </AlertDialog>
                </div>

                <div style={{ marginTop: '0.5rem' }}>
                    <button
                        onClick={async () => {
                            const newRole = userRole === 'recruiter' ? 'candidate' : 'recruiter';
                            setUserRole(newRole);
                            try {
                                const { error } = await supabase.from('users').upsert({
                                    id: user.id,
                                    role: newRole
                                }, { onConflict: 'id' });

                                if (error) throw error;
                                alert(`Role updated to ${newRole.toUpperCase()}. Change is saved to database.`);
                            } catch (e) {
                                console.error("Save failed", e);
                                alert("Failed to save role to DB, but switched locally.");
                            }
                        }}
                        style={{ fontSize: '0.7rem', color: '#94a3b8', background: 'transparent', border: 'none', textDecoration: 'underline', cursor: 'pointer' }}
                    >
                        (Switch Role to {userRole === 'recruiter' ? 'Candidate' : 'Recruiter'} - Saved)
                    </button>
                    <div style={{ marginTop: '1rem' }}>
                        <button
                            onClick={() => toast({
                                title: "Glassmorphic notifications are live!",
                                description: "This is using the new Sonner implementation with custom styling.",
                                variant: 'default'
                            })}
                            style={{
                                background: 'rgba(139, 92, 246, 0.2)',
                                border: '1px solid rgba(139, 92, 246, 0.4)',
                                color: '#a78bfa',
                                padding: '0.4rem 1rem',
                                borderRadius: '12px',
                                fontSize: '0.75rem',
                                cursor: 'pointer',
                                fontWeight: '600'
                            }}
                        >
                            ✨ Test Notification
                        </button>
                    </div>
                </div>
            </header >

            <nav style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
                <button style={navBtnStyle('/dashboard')} onClick={() => navigate('/dashboard')}>Job Listing</button>
                <button style={navBtnStyle('/dashboard/resume-builder')} onClick={() => navigate('/dashboard/resume-builder')}>CV Analyzer</button>
                <button style={navBtnStyle('/dashboard/skill-analyzer')} onClick={() => navigate('/dashboard/skill-analyzer')}>Roadmap</button>
                <button style={navBtnStyle('/dashboard/job-copilot')} onClick={() => navigate('/dashboard/job-copilot')}>🤖 Mock Interview</button>
                {/* 
                  Note: Recruiter AI 'AICallingAgent' isn't split into its own page yet in my plan, 
                  but user didn't explicitly ask. I'll leave it out of nav or link to it if I create a page. 
                  For now, I'll link to a placeholder or keep it if it was a tab. 
                  Given the request, I will assume it should also be separate or just not shown if not requested?
                  User asked for "job copilot", "ats resume", "ai skill". 
                  I will route Recruiter AI to a potential new page if needed, or just hide/keep as is.
                  Let's create a route for it too to be safe/consistent.
                */}
                {userRole === 'recruiter' && (
                    <button style={navBtnStyle('/dashboard/recruiter-agent')} onClick={() => navigate('/dashboard/recruiter-agent')}>☎️ AI Calling Agent</button>
                )}
            </nav>

            <div style={{ display: 'flex', gap: '2rem', maxWidth: '1400px', margin: '0 auto', width: '100%', padding: '0 1rem', flexWrap: 'wrap', alignItems: 'flex-start' }}>
                <main style={{ flex: '1', minWidth: '300px' }}>
                    <Outlet />
                </main>

                <aside style={{ width: '300px', flexShrink: 0, display: 'flex', flexDirection: 'column', gap: '2rem' }}>


                    <div style={{ width: '100%' }}>
                        <h4 style={{ margin: '0 0 0.5rem 0', color: '#94a3b8', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Sponsored</h4>
                        <a href="https://mangools.com/kwfinder?ref=a697750a76aee082549b42ca2" rel="nofollow sponsored" target="_blank" style={{
                            display: 'block',
                            borderRadius: '12px',
                            overflow: 'hidden',
                            boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
                            border: '1px solid rgba(255,255,255,0.1)',
                            opacity: 0.9,
                            transition: 'opacity 0.2s'
                        }}
                            onMouseOver={e => e.currentTarget.style.opacity = '1'}
                            onMouseOut={e => e.currentTarget.style.opacity = '0.9'}
                        >
                            <img
                                src="/mangools_banner.png"
                                alt="Try Mangools SEO Tools"
                                style={{ width: '100%', height: 'auto', display: 'block' }}
                            />
                        </a>
                    </div>
                </aside>
            </div>

            <Footer />

            <CommandDialog open={isCommandOpen} onOpenChange={setIsCommandOpen}>
                <CommandInput placeholder="Search actions and features..." />
                <CommandList>
                    <CommandEmpty>No results found.</CommandEmpty>
                    <CommandGroup heading="Core Features">
                        <CommandItem onSelect={() => { navigate('/dashboard'); setIsCommandOpen(false); }}>
                            <span>Search Jobs</span>
                            <CommandShortcut>SJ</CommandShortcut>
                        </CommandItem>
                        <CommandItem onSelect={() => { navigate('/dashboard/resume-builder'); setIsCommandOpen(false); }}>
                            <span>CV Analyzer</span>
                            <CommandShortcut>CA</CommandShortcut>
                        </CommandItem>
                        <CommandItem onSelect={() => { navigate('/dashboard/skill-analyzer'); setIsCommandOpen(false); }}>
                            <span>Career Roadmap</span>
                            <CommandShortcut>CR</CommandShortcut>
                        </CommandItem>
                        <CommandItem onSelect={() => { navigate('/dashboard/job-copilot'); setIsCommandOpen(false); }}>
                            <span>Mock Interview</span>
                            <CommandShortcut>MI</CommandShortcut>
                        </CommandItem>
                    </CommandGroup>
                    <CommandSeparator />
                    <CommandGroup heading="Settings & Admin">
                        <CommandItem onSelect={() => { navigate('/'); setIsCommandOpen(false); }}>
                            <span>Back to Landing Page</span>
                        </CommandItem>
                        <CommandItem onSelect={() => { handleSignOut(); setIsCommandOpen(false); }} style={{ color: '#ff6b6b' }}>
                            <span>Sign Out</span>
                        </CommandItem>
                    </CommandGroup>
                </CommandList>
            </CommandDialog>
            <Toaster />
        </div >
    );
};

export default Dashboard;
