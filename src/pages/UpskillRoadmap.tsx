import { useState } from "react";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import { Button } from "../components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Progress } from "../components/ui/progress";
import {
  TrendingUp,
  Brain,
  BookOpen,
  Video,
  Award,
  CheckCircle2,
  Lock,
  Crown,
  Sparkles,
  Zap,
  Globe,
  Shield,
  Target
} from "lucide-react";
import Background3D from "@/components/Background3D";

const learningPath = [
  {
    id: 1,
    title: "JavaScript Fundamentals",
    description: "Master the core concepts of JavaScript",
    duration: "4 weeks",
    status: "completed",
    progress: 100,
    resources: 12,
    level: "Beginner",
  },
  {
    id: 2,
    title: "React & Modern Frontend",
    description: "Build dynamic UIs with React and modern tools",
    duration: "6 weeks",
    status: "in-progress",
    progress: 75,
    resources: 18,
    level: "Intermediate",
  },
  {
    id: 3,
    title: "TypeScript Mastery",
    description: "Add type safety to your JavaScript code",
    duration: "3 weeks",
    status: "in-progress",
    progress: 45,
    resources: 10,
    level: "Intermediate",
  },
  {
    id: 4,
    title: "System Design",
    description: "Learn to design scalable systems",
    duration: "8 weeks",
    status: "locked",
    progress: 0,
    resources: 24,
    level: "Advanced",
  },
  {
    id: 5,
    title: "Advanced Algorithms",
    description: "Master complex algorithms and data structures",
    duration: "6 weeks",
    status: "locked",
    progress: 0,
    resources: 20,
    level: "Advanced",
  },
];

const mentoringSessions = [
  {
    title: "Career Path Consultation",
    duration: "60 min",
    description: "Personalized guidance on your career trajectory",
  },
  {
    title: "Code Review Session",
    duration: "45 min",
    description: "Get expert feedback on your projects",
  },
  {
    title: "Mock Interview",
    duration: "60 min",
    description: "Practice interviews with industry professionals",
  },
];

export function UpskillRoadmap() {
  const [showPricing, setShowPricing] = useState(false);

  return (
    <div className="min-h-screen bg-[#020617] text-white flex flex-col relative overflow-hidden selection:bg-primary/30">
      <Background3D />
      <Navbar />

      <div className="pt-32 pb-20 px-6 relative z-10">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "circOut" }}
          >
            <div className="text-center mb-16">
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="inline-flex items-center gap-2 px-6 py-2 bg-primary/10 border border-primary/20 rounded-full text-primary mb-6 shadow-[0_0_20px_rgba(59,130,246,0.1)]"
              >
                <Zap className="size-4 animate-pulse fill-primary" />
                <span className="text-[10px] font-black uppercase tracking-[0.3em]">AI-Driven Evolution Protocol</span>
              </motion.div>
              
              <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-6 leading-none">
                Your Neural <br/>
                <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent italic">Learning Roadmap.</span>
              </h1>
              
              <p className="text-xl text-slate-400 max-w-2xl mx-auto font-medium leading-relaxed mb-10">
                Identify technical gaps and architect your professional evolution with market-synchronized intelligence.
              </p>

              {!showPricing && (
                <Button
                  onClick={() => setShowPricing(true)}
                  className="h-20 px-16 bg-white text-black hover:bg-slate-100 font-black rounded-[24px] text-xl shadow-[0_20px_40px_rgba(255,255,255,0.1)] transition-all hover:scale-[1.05] active:scale-[0.98] group relative overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-black/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                  <Crown className="size-6 mr-3 text-amber-500 fill-amber-500 group-hover:scale-110 transition-transform" />
                  Upgrade to Premium - $3
                </Button>
              )}
            </div>

            {/* Pricing Card */}
            {showPricing && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                className="mb-16"
              >
                <Card className="max-w-4xl mx-auto bg-white/5 backdrop-blur-3xl border border-primary/20 rounded-[40px] p-2 overflow-hidden shadow-[0_0_80px_rgba(59,130,246,0.1)]">
                  <div className="p-10">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-10">
                      <div>
                        <CardTitle className="text-3xl font-black text-white uppercase tracking-tight mb-2">
                          Premium Upskill Protocol
                        </CardTitle>
                        <CardDescription className="text-slate-400 font-medium text-lg">
                          Everything you need to accelerate your professional matrix.
                        </CardDescription>
                      </div>
                      <div className="text-center md:text-right bg-primary/10 p-6 rounded-3xl border border-primary/20 min-w-[180px]">
                        <div className="flex items-baseline justify-center md:justify-end gap-2">
                            <span className="text-slate-500 font-bold line-through text-xl decoration-red-500/50 decoration-2">$99</span>
                            <span className="text-5xl font-black text-white italic">$3</span>
                        </div>
                        <div className="text-[10px] font-black text-primary uppercase tracking-[0.2em] mt-1">
                          per month
                        </div>
                      </div>
                    </div>
                    <div className="grid md:grid-cols-2 gap-6 mb-10">
                      {[
                        "AI-personalized learning roadmap",
                        "Unlimited access to all courses",
                        "Skill gap analysis & tracking",
                        "Curated learning resources",
                        "Progress tracking & analytics",
                        "2 mentorship sessions per month",
                        "Mock interview practice",
                        "Certificate of completion",
                      ].map((feature) => (
                        <div
                          key={feature}
                          className="flex items-center gap-4 p-4 bg-white/5 rounded-2xl border border-white/5"
                        >
                          <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center border border-emerald-500/20">
                            <CheckCircle2 className="size-4 text-emerald-400 flex-shrink-0" />
                          </div>
                          <span className="text-[11px] font-black uppercase tracking-widest text-slate-300">
                            {feature}
                          </span>
                        </div>
                      ))}
                    </div>
                    <Button className="w-full h-20 bg-white text-black hover:bg-slate-100 font-black rounded-3xl text-xl shadow-2xl transition-all group overflow-hidden relative">
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-black/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                      <Zap className="size-6 mr-3 fill-black" />
                      Initialize Subscription Now
                    </Button>
                    <p className="text-center mt-6 text-[10px] font-black uppercase tracking-[0.3em] text-emerald-400 animate-pulse">Big Discount Protocol Engaged</p>
                  </div>
                </Card>
              </motion.div>
            )}

            {/* Stats Overview */}
            <div className="grid md:grid-cols-4 gap-6 mb-16">
              {[
                { label: "Neural Progress", value: "68%", icon: TrendingUp, accent: "text-blue-400" },
                { label: "Vectors Mastered", value: "12", icon: Award, accent: "text-purple-400" },
                { label: "Indexation Hours", value: "145", icon: BookOpen, accent: "text-pink-400" },
                { label: "Synthesis Complete", value: "34", icon: Video, accent: "text-indigo-400" },
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                   <div className="bg-white/5 backdrop-blur-3xl border border-white/10 rounded-[32px] p-8 hover:bg-white/10 transition-colors group">
                      <div className={`w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center mb-6 border border-white/10 group-hover:scale-110 transition-transform`}>
                        <stat.icon className={`size-6 ${stat.accent}`} />
                      </div>
                      <div className="text-4xl font-black text-white italic mb-2">
                        {stat.value}
                      </div>
                      <div className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em]">
                        {stat.label}
                      </div>
                   </div>
                </motion.div>
              ))}
            </div>

            {/* Learning Path */}
            <div className="mb-16">
              <div className="flex items-center gap-4 mb-10">
                  <div className="h-[2px] w-12 bg-primary rounded-full" />
                  <h2 className="text-3xl font-black uppercase tracking-tight text-white">
                    Learning Protocol Path
                  </h2>
              </div>
              <div className="space-y-6">
                {learningPath.map((course, index) => (
                  <motion.div
                    key={course.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card
                      className={`bg-white/5 backdrop-blur-3xl border rounded-[40px] overflow-hidden transition-all duration-500 hover:bg-white/10 ${
                        course.status === "locked" ? "opacity-40 border-white/5 grayscale" : "border-white/10 shadow-2xl"
                      }`}
                    >
                      <CardContent className="p-10">
                        <div className="flex flex-col md:flex-row items-start md:items-center gap-8">
                          <div className="flex-shrink-0">
                            {course.status === "completed" && (
                              <div className="w-20 h-20 bg-emerald-500/10 rounded-[28px] flex items-center justify-center border border-emerald-500/20">
                                <CheckCircle2 className="size-10 text-emerald-400" />
                              </div>
                            )}
                            {course.status === "in-progress" && (
                              <div className="w-20 h-20 bg-primary/10 rounded-[28px] flex items-center justify-center border border-primary/20">
                                <Brain className="size-10 text-primary animate-pulse" />
                              </div>
                            )}
                            {course.status === "locked" && (
                              <div className="w-20 h-20 bg-slate-800 rounded-[28px] flex items-center justify-center border border-slate-700">
                                <Lock className="size-10 text-slate-500" />
                              </div>
                            )}
                          </div>

                          <div className="flex-1">
                            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-4">
                              <div>
                                <h3 className="text-2xl font-black text-white uppercase tracking-tight mb-2">
                                  {course.title}
                                </h3>
                                <p className="text-slate-400 font-medium">
                                  {course.description}
                                </p>
                              </div>
                              <div className="px-4 py-1.5 bg-white/5 border border-white/10 rounded-full text-[10px] font-black uppercase tracking-widest text-slate-300">
                                {course.level} Node
                              </div>
                            </div>

                            <div className="flex flex-wrap gap-6 text-[10px] font-black uppercase tracking-widest text-slate-500 mb-8">
                              <span className="flex items-center gap-2">
                                <BookOpen className="size-4 text-primary" />
                                {course.resources} Resources Indexed
                              </span>
                              <span className="flex items-center gap-2">
                                <Target className="size-4 text-purple-400" />
                                Cycle: {course.duration}
                              </span>
                            </div>

                            {course.status !== "locked" && (
                              <div className="mb-8">
                                <div className="flex items-center justify-between mb-3 text-[10px] font-black uppercase tracking-[0.2em]">
                                  <span className="text-slate-500">Synchronization Status</span>
                                  <span className="text-primary">{course.progress}% Complete</span>
                                </div>
                                <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                                    <motion.div 
                                        initial={{ width: 0 }}
                                        animate={{ width: `${course.progress}%` }}
                                        className="h-full bg-primary"
                                    />
                                </div>
                              </div>
                            )}

                            <div className="flex gap-4">
                              {course.status === "locked" ? (
                                <Button
                                  variant="ghost"
                                  disabled
                                  className="h-14 px-8 bg-white/5 text-slate-500 rounded-2xl font-black uppercase tracking-widest text-[10px]"
                                >
                                  <Lock className="size-4 mr-2" />
                                  Protocol Locked
                                </Button>
                              ) : (
                                <>
                                  <Button className="h-14 px-8 bg-white text-black hover:bg-slate-100 rounded-2xl font-black uppercase tracking-widest text-[10px] shadow-xl transition-all hover:scale-105 active:scale-95">
                                    {course.status === "completed" ? "Review Core" : "Resume Synthesis"}
                                  </Button>
                                  {course.status === "in-progress" && (
                                    <Button variant="ghost" className="h-14 px-8 bg-white/5 hover:bg-white/10 rounded-2xl font-black uppercase tracking-widest text-[10px] text-white">
                                      Neural Details
                                    </Button>
                                  )}
                                </>
                              )}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Mentoring Sessions */}
            <div className="pb-20">
              <div className="flex items-center gap-4 mb-10">
                  <div className="h-[2px] w-12 bg-primary rounded-full" />
                  <h2 className="text-3xl font-black uppercase tracking-tight text-white flex items-center gap-3">
                    <Crown className="size-8 text-amber-500 fill-amber-500" />
                    Premium Mentorship
                  </h2>
              </div>
              <div className="grid md:grid-cols-3 gap-8">
                {mentoringSessions.map((session, index) => (
                  <motion.div
                    key={session.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ y: -8 }}
                  >
                    <Card className="h-full bg-white/5 backdrop-blur-3xl border border-primary/20 rounded-[32px] overflow-hidden group hover:border-primary transition-all duration-300">
                      <CardHeader className="p-8">
                        <CardTitle className="text-xl font-black text-white uppercase tracking-tight mb-2">
                          {session.title}
                        </CardTitle>
                        <Badge variant="outline" className="w-fit border-primary/50 text-primary text-[9px] font-black tracking-[0.2em] uppercase px-4 py-1.5 rounded-full">
                          {session.duration} Interface
                        </Badge>
                      </CardHeader>
                      <CardContent className="p-8 pt-0">
                        <p className="text-slate-400 font-medium mb-8 leading-relaxed">
                          {session.description}
                        </p>
                        <Button
                          variant="ghost"
                          className="w-full h-14 bg-white/5 hover:bg-primary hover:text-white rounded-2xl font-black uppercase tracking-widest text-[10px] text-slate-300 border border-white/5 transition-all"
                        >
                          Schedule Session
                        </Button>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
      
      {/* Dynamic Grain Mesh */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] pointer-events-none" />
    </div>
  );
}

