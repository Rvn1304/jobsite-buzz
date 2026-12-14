import React, { useState } from 'react';
import { Linkedin, Send, MessageCircle, Share2, Check, Link as LinkIcon, Twitter, Instagram, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { Card } from '@/components/ui/card';

interface JobShareProps {
    url: string;
    title: string;
    applyUrl?: string;
}

const JobShare: React.FC<JobShareProps> = ({ url, title, applyUrl }) => {
    const [copied, setCopied] = useState(false);
    
    // Build full URL
    const fullUrl = url.startsWith('/') ? `${window.location.origin}${url}` : url;
    const encodedUrl = encodeURIComponent(fullUrl);
    const encodedTitle = encodeURIComponent(`Check out this job: ${title}`);

    const shareLinks = {
        linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
        telegram: `https://t.me/share/url?url=${encodedUrl}&text=${encodedTitle}`,
        whatsapp: `https://wa.me/?text=${encodedTitle}%20${encodedUrl}`,
        twitter: `https://x.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`,
    };

    const copyJobLink = () => {
        navigator.clipboard.writeText(fullUrl);
        toast.success("Identity link copied to clipboard");
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <Card className="bg-white/5 border-white/5 p-8 rounded-[32px] backdrop-blur-xl shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#39FF14]/10 blur-[60px] rounded-full -mr-16 -mt-16 group-hover:bg-[#39FF14]/20 transition-all duration-700" />
            
            <div className="relative z-10 space-y-8">
                <div className="flex items-center justify-between">
                    <div className="space-y-1">
                        <h4 className="text-white font-black text-sm uppercase tracking-[0.2em]">Deployment Hub</h4>
                        <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Share this opportunity</p>
                    </div>
                    <div className="w-10 h-10 rounded-xl bg-[#39FF14]/10 flex items-center justify-center">
                        <Share2 className="w-5 h-5 text-[#39FF14]" />
                    </div>
                </div>

                {/* Apply Button */}
                <Button 
                    asChild
                    className="w-full h-16 bg-gradient-to-r from-[#39FF14] to-emerald-600 hover:from-[#00C298] hover:to-emerald-500 text-white font-black rounded-2xl shadow-xl shadow-[#39FF14]/20 border-none relative overflow-hidden group/btn px-0"
                >
                    <a 
                        href={applyUrl || fullUrl} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-3 w-full"
                    >
                        <span className="relative z-10 flex items-center gap-2 text-lg">
                            Apply for Role
                            <Sparkles className="w-5 h-5 animate-pulse" />
                        </span>
                        <div className="absolute inset-0 bg-white/10 translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300" />
                    </a>
                </Button>

                {/* Social Grid */}
                <div className="grid grid-cols-4 gap-4">
                    {[
                        { id: 'linkedin', icon: Linkedin, color: 'text-[#0077b5]', bg: 'bg-[#0077b5]/10', hover: 'hover:bg-[#0077b5]', link: shareLinks.linkedin, label: 'LinkedIn' },
                        { id: 'telegram', icon: Send, color: 'text-[#0088cc]', bg: 'bg-[#0088cc]/10', hover: 'hover:bg-[#0088cc]', link: shareLinks.telegram, label: 'Telegram' },
                        { id: 'whatsapp', icon: MessageCircle, color: 'text-[#25d366]', bg: 'bg-[#25d366]/10', hover: 'hover:bg-[#25d366]', link: shareLinks.whatsapp, label: 'WhatsApp' },
                        { id: 'twitter', icon: Twitter, color: 'text-white', bg: 'bg-white/5', hover: 'hover:bg-white hover:text-black', link: shareLinks.twitter, label: 'X' },
                    ].map((platform) => (
                        <a 
                            key={platform.id}
                            href={platform.link} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className={`flex flex-col items-center justify-center aspect-square ${platform.bg} ${platform.hover} ${platform.color} hover:text-white border border-white/5 rounded-2xl transition-all group/icon shadow-lg`}
                            title={platform.label}
                        >
                            <platform.icon className="w-6 h-6 group-hover/icon:scale-110 transition-transform" />
                        </a>
                    ))}
                </div>

                <div className="pt-2">
                    <button 
                        onClick={copyJobLink}
                        className={`flex items-center justify-between w-full h-12 px-5 rounded-xl border transition-all ${
                            copied 
                            ? "bg-emerald-500/20 text-emerald-400 border-emerald-500/30" 
                            : "bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white border-white/5"
                        }`}
                    >
                        <span className="text-[10px] font-black uppercase tracking-widest">
                            {copied ? "Link Secured" : "Direct Link"}
                        </span>
                        {copied ? <Check className="w-4 h-4" /> : <LinkIcon className="w-4 h-4" />}
                    </button>
                    <div className="mt-4 flex items-center gap-2 justify-center opacity-20 group-hover:opacity-40 transition-opacity">
                        <div className="h-[1px] flex-1 bg-white/20" />
                        <span className="text-[8px] font-black uppercase tracking-[0.3em]">Encrypted Link</span>
                        <div className="h-[1px] flex-1 bg-white/20" />
                    </div>
                </div>
            </div>
        </Card>
    );
};

export default JobShare;
