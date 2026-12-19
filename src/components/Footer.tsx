import React from 'react';
import { 
    Briefcase, 
    Facebook, 
    Twitter, 
    Linkedin, 
    Instagram, 
    Youtube, 
    Send, 
    ArrowUpRight, 
    Shield, 
    Globe, 
    Zap,
    MessageCircle,
    Command
} from "lucide-react";
import { Link } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const Footer = () => {
    const footerLinks = {
        "Career Protocol": [
            { name: "Live Opportunity Scan", href: "/jobs" },
            { name: "Referral Network", href: "https://www.refer.me/job-board" },
            { name: "Quantum Career Advice", href: "#" },
            { name: "Engine: Resume Writing", href: "/candidate/resume" },
            { name: "Value Estimator", href: "#" },
        ],
        "Employer Center": [
            { name: "Post a Job", href: "/login?role=recruiter" },
            { name: "Talent Search", href: "#" },
            { name: "Remote Sync", href: "https://remotive.com/join?via=jobsitebuzz" },
            { name: "Pricing Plans", href: "/upgrade" },
            { name: "Enterprise Solutions", href: "#" },
        ],
        "Platform Core": [
            { name: "About Us", href: "/about" },
            { name: "System Nodes", href: "#" },
            { name: "Intelligence Blog", href: "#" },
            { name: "Contact Support", href: "/contact" },
        ],
        "Compliance": [
            { name: "Data Protocol", href: "/privacy" },
            { name: "Usage Terms", href: "/terms" },
            { name: "Refund Logic", href: "/refund" },
            { name: "Accessibility V2", href: "#" },
        ],
    };

    const socialLinks = [
        { icon: Facebook, href: "https://www.facebook.com/profile.php?id=61586930440994", color: "hover:text-[#1877F2]", bg: "hover:bg-[#1877F2]/10" },
        { icon: Twitter, href: "https://x.com/JobsiteBuzz", color: "hover:text-white", bg: "hover:bg-white/10" },
        { icon: Linkedin, href: "https://www.linkedin.com/company/jobsitebuzz/about", color: "hover:text-[#0A66C2]", bg: "hover:bg-[#0A66C2]/10" },
        { icon: Instagram, href: "https://instagram.com/jobsite.buzz", color: "hover:text-[#E4405F]", bg: "hover:bg-[#E4405F]/10" },
        { icon: Youtube, href: "https://youtube.com/@jobsite-buzz", color: "hover:text-[#FF0000]", bg: "hover:bg-[#FF0000]/10" },
    ];

    return (
        <footer className="relative bg-[#030912]/80 backdrop-blur-xl border-t border-cyan-400/15 pt-20 pb-12 overflow-hidden selection:bg-cyan-400/30">
            {/* Background Effects */}
            <div className="absolute inset-0 pointer-events-none opacity-20">
                <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-[#39FF14]/10 rounded-full blur-[120px]" />
                <div className="absolute top-[-10%] left-[-10%] w-[400px] h-[400px] bg-blue-600/5 rounded-full blur-[100px]" />
            </div>

            <div className="container relative z-10 mx-auto px-6 sm:px-10">
                <div className="grid grid-cols-1 lg:grid-cols-6 gap-16 mb-20">
                    {/* Brand Column */}
                    <div className="lg:col-span-2 space-y-8">
                        <Link to="/" className="flex items-center gap-3 group">
                            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#1F51FF] via-[#0FF0FC] to-[#39FF14] flex items-center justify-center group-hover:rotate-12 transition-all shadow-xl shadow-[#1F51FF]/20">
                                <Command className="w-6 h-6 text-white" />
                            </div>
                            <div className="flex flex-col">
                                <span className="text-2xl font-black text-[#FBFFFF] text-neon-white tracking-tighter uppercase">Jobsite<span className="text-[#39FF14] italic text-neon-green">.buzz</span></span>
                                <span className="text-[9px] font-black tracking-[0.4em] text-slate-500 uppercase mt-0.5">Premier Career Network</span>
                            </div>
                        </Link>
                        <p className="text-slate-400 text-base font-medium leading-relaxed max-w-sm">
                            The world's most advanced AI-powered career accelerator. Direct indexing of <span className="text-white font-bold underline decoration-[#39FF14]/50">130,000+ verified opportunities</span> across the global tech spectrum.
                        </p>
                        
                        <div className="flex flex-col gap-4">
                            <div className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">Security Protocols</div>
                            <div className="flex items-center gap-6 opacity-60">
                                <div className="flex items-center gap-2">
                                    <Shield className="w-4 h-4 text-[#39FF14]" />
                                    <span className="text-[9px] font-black text-white uppercase tracking-widest">AES-256</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Globe className="w-4 h-4 text-blue-400" />
                                    <span className="text-[9px] font-black text-white uppercase tracking-widest">Global Link</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Zap className="w-4 h-4 text-indigo-400" />
                                    <span className="text-[9px] font-black text-white uppercase tracking-widest">Verified</span>
                                </div>
                            </div>
                        </div>

                        <div className="pt-4 space-y-2 border-t border-white/5">
                            <div className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">Office Node (003)</div>
                            <p className="text-[11px] font-medium text-slate-500 leading-relaxed uppercase tracking-wider">
                                3rd Floor, No 90, Industrialist Area, GR Icon, Jyoti Nivas College Rd, <br/>
                                opposite Gilly's 104, 5th Block, Koramangala, <br/>
                                Bengaluru, Karnataka 560034
                            </p>
                        </div>
                    </div>

                    {/* Links Grid */}
                    <div className="lg:col-span-4 grid grid-cols-2 md:grid-cols-4 gap-12">
                        {Object.entries(footerLinks).map(([category, links]) => (
                            <div key={category} className="space-y-6">
                                <h4 className="text-[11px] font-black text-white uppercase tracking-[0.2em] border-l-2 border-[#39FF14] pl-3">{category}</h4>
                                <ul className="space-y-4">
                                    {links.map((link) => (
                                        <li key={link.name}>
                                            {link.href.startsWith('http') ? (
                                                <a 
                                                    href={link.href}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="text-sm font-bold text-slate-500 hover:text-white transition-all flex items-center group/link"
                                                >
                                                    {link.name}
                                                    <ArrowUpRight className="w-3 h-3 ml-1 opacity-0 group-hover/link:opacity-100 transition-opacity text-[#39FF14]" />
                                                </a>
                                            ) : (
                                                <Link 
                                                    to={link.href}
                                                    className="text-sm font-bold text-slate-500 hover:text-white transition-all flex items-center group/link"
                                                >
                                                    {link.name}
                                                    <ChevronRight className="w-3 h-3 ml-1 opacity-0 group-hover/link:opacity-100 transition-opacity text-[#39FF14]" />
                                                </Link>
                                            )}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Secure Deployment Bar */}
                <div className="bg-white/[0.03] backdrop-blur-2xl border border-white/5 rounded-[32px] p-8 mb-20 flex flex-col md:flex-row items-center justify-between gap-8 group/share">
                    <div className="flex items-center gap-6">
                        <div className="w-14 h-14 rounded-2xl bg-[#39FF14]/10 flex items-center justify-center group-hover:rotate-12 transition-all">
                            <Send className="w-6 h-6 text-[#39FF14]" />
                        </div>
                        <div>
                            <div className="text-lg font-black text-white tracking-tight">Invite your network</div>
                            <div className="text-xs font-bold text-slate-500 mt-0.5">Share jobsite.buzz with your professional network.</div>
                        </div>
                    </div>
                    
                    <div className="flex items-center gap-3">
                        <Button 
                            variant="outline" 
                            className="bg-white/5 border-white/10 hover:bg-white/10 rounded-xl gap-2 h-12 px-6"
                            onClick={() => window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(window.location.origin)}`, '_blank')}
                        >
                            <Linkedin className="w-4 h-4 text-blue-400" />
                            <span className="font-bold text-[10px] uppercase tracking-widest">LinkedIn</span>
                        </Button>
                        <Button 
                            variant="outline" 
                            className="bg-white/5 border-white/10 hover:bg-white/10 rounded-xl gap-2 h-12 px-6"
                            onClick={() => window.open(`https://t.me/share/url?url=${encodeURIComponent(window.location.origin)}&text=${encodeURIComponent('Join the Quantum Career Network at jobsite.buzz!')}`, '_blank')}
                        >
                            <MessageCircle className="w-4 h-4 text-blue-300" />
                            <span className="font-bold text-[10px] uppercase tracking-widest">Telegram</span>
                        </Button>
                        <div className="h-10 w-[1px] bg-white/10 mx-2" />
                        <div className="flex items-center gap-2">
                             {socialLinks.map((social, i) => (
                                <a 
                                    key={i} 
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={`w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 transition-all ${social.color} ${social.bg}`}
                                >
                                    <social.icon className="w-4 h-4" />
                                </a>
                             ))}
                        </div>
                    </div>
                </div>

                {/* Terminal Metadata */}
                <div className="flex flex-col lg:flex-row items-center justify-between gap-8 pt-12 border-t border-white/5">
                    <div className="flex flex-col items-center lg:items-start gap-2">
                        <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500">
                            © 2026 jobsite.buzz. ALL RIGHTS RESERVED.
                        </p>
                        <div className="flex items-center gap-4 text-[9px] font-black text-[#39FF14]/50 uppercase tracking-[0.2em]">
                            <span>Build: 12.04.Quantum</span>
                            <span className="w-1 h-1 bg-white/10 rounded-full" />
                            <span>Latency: 14ms</span>
                            <span className="w-1 h-1 bg-white/10 rounded-full" />
                            <span>System: Balanced</span>
                        </div>
                    </div>
                    
                    <div className="flex items-center gap-10">
                        <Link to="/privacy" className="text-[10px] font-black uppercase tracking-widest text-slate-500 hover:text-white transition-colors">Privacy</Link>
                        <Link to="/terms" className="text-[10px] font-black uppercase tracking-widest text-slate-500 hover:text-white transition-colors">Terms</Link>
                        <Link to="/refund" className="text-[10px] font-black uppercase tracking-widest text-slate-500 hover:text-white transition-colors">Refunds</Link>
                    </div>
                </div>
            </div>
            
            {/* Grain Overlay */}
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] pointer-events-none" />
        </footer>
    );
};

export default Footer;

import { ChevronRight } from "lucide-react";
