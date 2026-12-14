import React from 'react';
import { Button } from "@/components/ui/button";
import { MessageSquare, Send, Mail, CheckCircle2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const AlertsSection = () => {
    const channels = [
        {
            name: "WhatsApp",
            icon: MessageSquare,
            description: "Instant alerts for jobs matching your profile directly on your phone.",
            color: "bg-[#25D366]",
            label: "Open WhatsApp"
        },
        {
            name: "Telegram",
            icon: Send,
            description: "Join our exclusive channel for real-time verified remote job postings.",
            color: "bg-[#0088cc]",
            label: "Join Telegram"
        },
        {
            name: "Email Digest",
            icon: Mail,
            description: "Daily personalized newsletter with the top 10 matches for the day.",
            color: "bg-primary",
            label: "Subscribe Now"
        }
    ];

    return (
        <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
            {/* Background Accents */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] -z-0 opacity-50" />
            <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-emerald-500/10 rounded-full blur-[100px] -z-0 opacity-30" />

            <div className="container mx-auto px-4 relative z-10">
                <div className="flex flex-col lg:flex-row items-center gap-16">
                    <div className="flex-1 space-y-8 text-center lg:text-left">
                        <BadgeCheck className="w-12 h-12 text-emerald-500 mx-auto lg:mx-0" />
                        <h2 className="text-[clamp(2rem,5vw,3.5rem)] font-black leading-tight tracking-tight">
                            Never Miss a <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-blue-400">Verified Match</span>
                        </h2>
                        <p className="text-xl text-slate-400 font-medium max-w-xl mx-auto lg:mx-0">
                            Remote jobs are competitive. We deliver hand-verified matches to your favorite apps as soon as they go live.
                        </p>
                        
                        <div className="space-y-4 pt-4">
                            {[
                                "No more refreshing job boards all day",
                                "100% verified, active roles only",
                                "Stop competing with bots and spam"
                            ].map((text) => (
                                <div key={text} className="flex items-center gap-3 justify-center lg:justify-start">
                                    <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                                    <span className="font-bold text-slate-300 uppercase tracking-widest text-xs">{text}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="flex-1 w-full max-w-md space-y-4">
                        {channels.map((channel) => (
                            <Card key={channel.name} className="bg-slate-800/50 border-slate-700/50 backdrop-blur-xl hover:bg-slate-800 transition-all duration-300 group">
                                <CardContent className="p-6">
                                    <div className="flex items-center gap-6">
                                        <div className={`w-14 h-14 rounded-2xl ${channel.color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}>
                                            <channel.icon className="w-8 h-8 text-white" />
                                        </div>
                                        <div className="flex-1">
                                            <h3 className="text-xl font-black text-white mb-1">{channel.name}</h3>
                                            <p className="text-sm text-slate-400 font-medium leading-tight">{channel.description}</p>
                                        </div>
                                    </div>
                                    <Button className={`w-full mt-6 h-12 font-black uppercase tracking-widest ${channel.color} hover:opacity-90 text-white shadow-xl`}>
                                        {channel.label}
                                    </Button>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

// Internal component for the section
const BadgeCheck = ({ className }: { className?: string }) => (
    <div className={className}>
        <CheckCircle2 className="w-full h-full" />
    </div>
);

export default AlertsSection;
