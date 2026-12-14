import React from 'react';
import { Card } from "@/components/ui/card";
import { useLocation } from 'react-router-dom';
import { Sparkles, Settings, User, Users, Rss } from 'lucide-react';

export const PlaceholderView = () => {
  const location = useLocation();
  const path = location.pathname.split('/').pop() || 'overview';
  
  const config: Record<string, { title: string, icon: any, color: string, desc: string }> = {
    team: { 
      title: "Team Management", 
      icon: Users, 
      color: "text-[#39FF14]", 
      desc: "Manage your organizational roles and permissions here." 
    },
    settings: { 
      title: "Settings & Configuration", 
      icon: Settings, 
      color: "text-blue-400", 
      desc: "Customize your account preferences and notification settings." 
    },
    profile: { 
      title: "User Profile", 
      icon: User, 
      color: "text-indigo-400", 
      desc: "Update your personal information and professional credentials." 
    },
    feeds: { 
      title: "External News Feeds", 
      icon: Rss, 
      color: "text-orange-400", 
      desc: "Stay updated with the latest industry news and job market trends." 
    }
  };

  const current = config[path] || { 
    title: path.charAt(0).toUpperCase() + path.slice(1), 
    icon: Sparkles, 
    color: "text-purple-400", 
    desc: "This section is currently under development to bring you the best experience." 
  };

  return (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-4">
          <div className={`w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10`}>
            <current.icon className={`h-6 w-6 ${current.color}`} />
          </div>
          <div>
            <h1 className="text-4xl font-black tracking-tight">{current.title}</h1>
            <p className="text-slate-400 font-medium text-base mt-1">{current.desc}</p>
          </div>
        </div>
      </div>

      <Card className="bg-white/[0.03] border-white/5 p-20 rounded-[40px] flex flex-col items-center justify-center text-center backdrop-blur-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#39FF14]/5 blur-[100px] rounded-full" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-600/5 blur-[100px] rounded-full" />
        
        <div className="relative z-10 space-y-6">
          <div className={`w-24 h-24 rounded-[32px] bg-white/5 border border-white/10 flex items-center justify-center mx-auto mb-8`}>
             <current.icon className={`h-10 w-10 ${current.color} animate-pulse`} />
          </div>
          <h2 className="text-2xl font-black">Coming Soon</h2>
          <p className="text-slate-400 max-w-md mx-auto font-medium">
            We are working hard to finalize the {current.title} module. It will be available in the next update.
          </p>
          <div className="flex gap-4 justify-center mt-10">
             <div className="h-1.5 w-12 bg-[#39FF14] rounded-full opacity-50" />
             <div className="h-1.5 w-12 bg-blue-500 rounded-full opacity-50" />
             <div className="h-1.5 w-12 bg-indigo-500 rounded-full opacity-50" />
          </div>
        </div>
      </Card>
    </div>
  );
};

