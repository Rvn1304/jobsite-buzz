import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Briefcase, 
  Target, 
  ArrowRight, 
  Play, 
  FileText, 
  Search,
  TrendingUp,
  Award,
  ChevronRight,
  Sparkles,
  Zap
} from 'lucide-react';
import { Progress } from "@/components/ui/progress";
import { useNavigate, Link } from 'react-router-dom';
import { motion } from "framer-motion";
import { useAuthContext } from "@/contexts/AuthContext";

export const CandidateOverview = () => {
  const navigate = useNavigate();
  const { profile } = useAuthContext();
  const firstName = profile?.full_name?.split(' ')[0] || 'User';

  const stats = [
    { label: "Job Applications", value: "24", sub: "5 new matches today", icon: Briefcase, color: "text-blue-400", bg: "bg-blue-400/10", shadow: "shadow-blue-500/5" },
    { label: "Profile Views", value: "147", sub: "+23% from last week", icon: Target, color: "text-[#39FF14]", bg: "bg-[#39FF14]/10", shadow: "shadow-[#39FF14]/5" },
    { label: "Skills Progress", value: "68%", sub: "3 skills completed", icon: Award, color: "text-pink-400", bg: "bg-pink-400/10", shadow: "shadow-pink-500/5" },
  ];

  const services = [
    { 
      title: "AI Job Search", 
      desc: "Find personalized job matches with AI", 
      icon: Search, 
      path: "/candidate/jobs", 
      gradient: "from-blue-500 to-blue-700",
      border: "hover:border-blue-400/50"
    },
    { 
      title: "Resume Writing", 
      desc: "Craft ATS-optimized resumes with AI", 
      icon: FileText, 
      path: "/candidate/resume", 
      gradient: "from-purple-500 to-purple-700",
      border: "hover:border-purple-400/50"
    },
    { 
      title: "Upskill Roadmap", 
      desc: "Get personalized learning paths", 
      icon: TrendingUp, 
      path: "/candidate/upskill", 
      gradient: "from-pink-500 to-rose-700",
      border: "hover:border-pink-400/50"
    },
  ];

  const learningPaths = [
    { title: "React Advanced Patterns", progress: 75, status: "Active" },
    { title: "System Design Fundamentals", progress: 45, status: "In Progress" },
    { title: "TypeScript Mastery", progress: 90, status: "Almost Complete" },
  ];

  return (
    <div className="space-y-12 pb-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 rounded-full text-[10px] font-black uppercase tracking-widest text-primary mb-4 border border-primary/20">
              <Sparkles className="w-3 h-3" />
              Quantum Mode Active
            </div>
            <h1 className="text-5xl font-black tracking-tight mb-3">
               Welcome back, <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-400">{firstName}!</span> 👋
            </h1>
            <p className="text-slate-400 text-lg font-medium">Here's your career journey at a glance</p>
          </div>
          <Button 
            onClick={() => navigate('/candidate/jobs')} 
            className="bg-[#39FF14] hover:bg-[#008f70] text-white font-black rounded-2xl h-16 px-10 text-lg shadow-[0_20px_40px_rgba(57, 255, 20,0.25)] hover:scale-105 active:scale-95 transition-all"
          >
            Explore Opportunities
            <ArrowRight className="ml-3 h-5 w-5" />
          </Button>
        </div>

        {/* Quick Stats Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * (i + 1) }}
            >
              <Card className={`bg-white/[0.03] border-white/5 p-8 rounded-[32px] hover:bg-white/[0.05] transition-all group relative overflow-hidden backdrop-blur-2xl`}>
                <div className="flex items-center justify-between mb-8">
                  <div className={`w-14 h-14 rounded-2xl ${stat.bg} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                    <stat.icon className={`h-7 w-7 ${stat.color}`} />
                  </div>
                  <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{stat.label}</div>
                </div>
                <div className="space-y-2">
                  <div className="text-4xl font-black tracking-tighter">{stat.value}</div>
                  <p className="text-xs font-bold text-slate-500">{stat.sub}</p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Main Services Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {services.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 + (i * 0.1) }}
              whileHover={{ scale: 1.02 }}
              className="h-full"
            >
              <Card 
                onClick={() => navigate(service.path)}
                className={`h-full bg-white/[0.02] border-2 border-transparent ${service.border} transition-all cursor-pointer rounded-[40px] p-8 overflow-hidden backdrop-blur-3xl group`}
              >
                <div className="flex flex-col h-full">
                  <div className={`w-16 h-16 bg-gradient-to-br ${service.gradient} rounded-[24px] flex items-center justify-center mb-8 group-hover:scale-110 group-hover:rotate-6 transition-all shadow-2xl shadow-black/50`}>
                    <service.icon className="size-8 text-white" />
                  </div>
                  <CardTitle className="text-2xl font-black tracking-tight mb-3 text-white">{service.title}</CardTitle>
                  <CardDescription className="text-slate-400 font-medium text-base mb-8 flex-1">
                    {service.desc}
                  </CardDescription>
                  <Button className={`w-full bg-gradient-to-r ${service.gradient} h-14 rounded-2xl font-black uppercase tracking-widest text-xs shadow-xl group-hover:shadow-[0_10px_30px_rgba(0,0,0,0.3)] transition-all`}>
                    Access Tool
                  </Button>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Learning Progress Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <Card className="bg-white/[0.02] border-white/5 p-12 rounded-[48px] backdrop-blur-3xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-12 opacity-10">
                <Zap className="w-48 h-48 text-primary" />
            </div>
            
            <div className="mb-12">
              <h3 className="text-3xl font-black tracking-tight mb-2">Learning Pulse</h3>
              <p className="text-slate-500 font-bold uppercase tracking-widest text-[10px]">Continue where you left off</p>
            </div>

            <div className="space-y-12">
              {learningPaths.map((path, i) => (
                <div key={i} className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex flex-col">
                        <span className="text-lg font-black text-white">{path.title}</span>
                        <span className="text-[10px] font-black text-primary uppercase tracking-[0.2em]">{path.status}</span>
                    </div>
                    <span className="text-xl font-black text-white">{path.progress}%</span>
                  </div>
                  <div className="relative h-3 w-full bg-white/[0.05] rounded-full overflow-hidden">
                    <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${path.progress}%` }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                        className="absolute top-0 left-0 h-full bg-gradient-to-r from-primary via-blue-400 to-indigo-500 rounded-full"
                    />
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>
      </motion.div>
    </div>
  );
};

