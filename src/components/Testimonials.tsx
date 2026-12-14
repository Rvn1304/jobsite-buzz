import { Star, Quote, Sparkles, Shield, Zap, Globe, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";

const Testimonials = () => {
    const testimonials = [
        {
            name: "Sarah Chen",
            role: "Software Engineer",
            company: "Google",
            image: "SC",
            content: "jobsite.buzz quantum matches helped me land my dream role at Google. The intelligence protocols are incredibly light-years ahead of anything else.",
            rating: 5,
            atsMetrics: {
                score: 98,
                verification: "Elite Match",
                topSkills: ["React", "TypeScript", "Node.js"]
            },
            accent: "from-blue-500 to-indigo-600"
        },
        {
            name: "Michael Rodriguez",
            role: "Product Lead",
            company: "Spotify",
            image: "MR",
            content: "The AI matching is breathtakingly accurate. Within 2 weeks, my command center was flooded with interview requests from top-tier nodes.",
            rating: 5,
            atsMetrics: {
                score: 95,
                verification: "Highly Optimized",
                topSkills: ["Product Strategy", "Growth", "Analytics"]
            },
            accent: "from-emerald-500 to-[#39FF14]"
        },
        {
            name: "Priya Patel",
            role: "UX Designer",
            company: "Airbnb",
            image: "PP",
            content: "The career resources and interview prep engine were game-changers. I felt completely prepared for the technical evolution rounds.",
            rating: 5,
            atsMetrics: {
                score: 99,
                verification: "Perfect Match",
                topSkills: ["Figma", "User Research", "Interaction"]
            },
            accent: "from-rose-500 to-pink-600"
        },
    ];

    return (
        <section id="about" className="py-32 bg-[#020617] relative overflow-hidden selection:bg-primary/30">
            {/* Background Decor */}
            <div className="absolute inset-0 pointer-events-none opacity-20">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1200px] h-[1200px] bg-primary/5 rounded-full blur-[160px]" />
            </div>

            <div className="container relative z-10 mx-auto px-6">
                {/* Section Header */}
                <div className="text-center max-w-3xl mx-auto mb-24">
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                    >
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 rounded-full text-[10px] font-black uppercase tracking-widest text-[#39FF14] mb-6 border border-[#39FF14]/20">
                            <Sparkles className="w-3 h-3" />
                            Verified Experience Logs
                        </div>
                        <h2 className="text-4xl sm:text-6xl font-black text-white leading-[0.9] tracking-tighter mb-8 max-w-2xl mx-auto">
                            The Quantum <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#39FF14] to-blue-400 italic">Success</span> Report.
                        </h2>
                        <p className="text-xl text-slate-400 font-medium leading-relaxed">
                            Join over <span className="text-white font-bold">50,000+ professionals</span> who've navigated their career trajectory through our AI-accelerated indexing system.
                        </p>
                    </motion.div>
                </div>

                {/* Testimonials Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 mb-24">
                    {testimonials.map((testimonial, index) => (
                        <motion.div
                            key={testimonial.name}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: index * 0.2 }}
                            viewport={{ once: true }}
                            className="relative p-10 rounded-[40px] bg-white/[0.02] border border-white/5 backdrop-blur-3xl hover:bg-white/[0.04] transition-all group flex flex-col h-full shadow-2xl"
                        >
                            {/* Quote Icon */}
                            <div className={`absolute -top-5 -right-5 w-16 h-16 rounded-3xl bg-gradient-to-br ${testimonial.accent} flex items-center justify-center shadow-2xl shadow-black/50 group-hover:rotate-12 transition-all`}>
                                <Quote className="w-8 h-8 text-white fill-white" />
                            </div>

                            {/* Rating */}
                            <div className="flex gap-1.5 mb-8">
                                {[...Array(testimonial.rating)].map((_, i) => (
                                    <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                                ))}
                            </div>

                            {/* Content */}
                            <p className="text-slate-300 text-lg font-medium mb-10 leading-relaxed flex-grow italic tracking-tight">
                                "{testimonial.content}"
                            </p>

                            {/* Verified Stats Section */}
                            <div className="mb-10 p-6 rounded-3xl bg-white/[0.03] border border-white/5 group-hover:border-[#39FF14]/20 transition-all">
                                <div className="flex justify-between items-center mb-4">
                                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">Atomic ATS Index</span>
                                    <span className="text-sm font-black text-white tracking-tighter">
                                        {testimonial.atsMetrics.score}% Match Efficiency
                                    </span>
                                </div>
                                <div className="w-full bg-white/5 rounded-full h-2 mb-6 overflow-hidden">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        whileInView={{ width: `${testimonial.atsMetrics.score}%` }}
                                        transition={{ duration: 1.5, delay: index * 0.3 }}
                                        viewport={{ once: true }}
                                        className={`h-full rounded-full bg-gradient-to-r ${testimonial.accent}`}
                                    ></motion.div>
                                </div>
                                <div className="flex flex-wrap gap-2">
                                    {testimonial.atsMetrics.topSkills.map((skill) => (
                                        <Badge key={skill} variant="outline" className="text-[9px] font-black uppercase tracking-widest px-3 py-1 bg-white/5 border-white/5 text-slate-400 group-hover:text-white group-hover:border-white/10 transition-all">
                                            {skill}
                                        </Badge>
                                    ))}
                                </div>
                            </div>

                            {/* Author Node */}
                            <div className="flex items-center gap-5 mt-auto pt-8 border-t border-white/5 group-hover:border-[#008f70]/20 transition-all">
                                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${testimonial.accent} flex items-center justify-center text-white font-black text-xl shadow-xl`}>
                                    {testimonial.image}
                                </div>
                                <div>
                                    <h4 className="font-black text-white text-lg tracking-tight mb-0.5">{testimonial.name}</h4>
                                    <div className="flex items-center gap-2">
                                        <div className="w-1 h-1 bg-primary rounded-full animate-pulse" />
                                        <p className="text-[10px] font-black uppercase tracking-widest text-[#39FF14]">
                                            {testimonial.role} <span className="text-slate-600 mx-1">/</span> {testimonial.company}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Quantum Fleet Dashboard Metrics */}
                <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="p-12 lg:p-16 rounded-[48px] bg-white/[0.02] backdrop-blur-3xl border border-white/5 relative overflow-hidden shadow-[0_40px_100px_rgba(0,0,0,0.5)] group"
                >
                    {/* Inner Highlights */}
                    <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-[100px] -mr-48 -mt-48 transition-transform duration-1000 group-hover:scale-150" />
                    
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12 text-center relative z-10">
                        {[
                            { label: "Success Rate", value: "95%", icon: Shield, color: "text-emerald-400" },
                            { label: "Jobs Deployed", value: "2.5M+", icon: Globe, color: "text-blue-400" },
                            { label: "Avg Hire Speed", value: "14 Days", icon: Zap, color: "text-yellow-400" },
                            { label: "User Rating", value: "4.9/5", icon: TrendingUp, color: "text-indigo-400" }
                        ].map((stat, i) => (
                            <div key={i} className="space-y-4">
                                <div className="flex items-center justify-center w-12 h-12 rounded-2xl bg-white/5 mx-auto mb-6 group-hover:scale-110 transition-transform">
                                    <stat.icon className={`w-6 h-6 ${stat.color}`} />
                                </div>
                                <div className="text-4xl lg:text-5xl font-black text-white tracking-tighter mb-1">{stat.value}</div>
                                <div className="text-[9px] font-black uppercase tracking-[0.3em] text-[#39FF14]">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>
            
            {/* Grain Overlay */}
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] pointer-events-none" />
        </section>
    );
};

export default Testimonials;
