import React from 'react';
import { motion } from 'framer-motion';
import { 
    Search, 
    FileText, 
    TrendingUp, 
    Check, 
    Sparkles,
    Globe,
    Zap,
    Cpu,
    Target,
    Shield
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';

const services = [
    {
        title: "AI Job Search",
        description: "Discover personalized job opportunities matched to your neural skills and technical aspirations with quantum indexing.",
        price: "Free",
        originalPrice: null,
        icon: Search,
        accent: "from-blue-500 to-indigo-600",
        features: [
            "AI-powered job matching",
            "Real-time job alerts",
            "One-click applications",
            "Company insights & reviews",
            "Salary comparisons"
        ]
    },
    {
        title: "Resume Writing",
        description: "Deploy an ATS-optimized career matrix engineered by AI and finalized by technical architecture experts.",
        price: "3",
        originalPrice: "49",
        icon: FileText,
        accent: "from-purple-500 to-pink-600",
        features: [
            "AI-generated resume",
            "ATS optimization",
            "Industry-specific templates",
            "Expert review included",
            "Unlimited revisions"
        ]
    },
    {
        title: "Upskill Roadmap",
        description: "Personalized evolution path with AI-curated intelligence resources and 1-on-1 neural mentorship.",
        price: "3",
        period: "/mo",
        originalPrice: "99",
        icon: TrendingUp,
        accent: "from-pink-500 to-rose-600",
        isPremium: true,
        features: [
            "AI-personalized roadmap",
            "Skill gap analysis",
            "Curated learning resources",
            "Progress tracking",
            "1-on-1 mentorship sessions"
        ]
    }
];

const ServicesSection = () => {
    const navigate = useNavigate();

    const handleServiceClick = (title: string) => {
        switch (title) {
            case "AI Job Search":
                navigate("/candidate/jobs");
                break;
            case "Resume Writing":
                navigate("/candidate/resume");
                break;
            case "Upskill Roadmap":
                navigate("/candidate/upskill");
                break;
            default:
                break;
        }
    };

    return (
        <section id="services" className="relative py-32 overflow-hidden bg-[#020617] selection:bg-primary/30">
            {/* Background Glows */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none opacity-20">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-600/10 rounded-full blur-[120px]" />
                <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-600/5 rounded-full blur-[100px]" />
            </div>

            <div className="container relative z-10 mx-auto px-6 sm:px-10">
                <div className="text-center mb-24 relative">
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        className="absolute -top-12 left-1/2 -translate-x-1/2"
                    >
                         <div className="px-8 py-3 bg-gradient-to-r from-red-600 via-rose-600 to-red-600 text-white text-[12px] font-black uppercase tracking-[0.4em] rounded-full shadow-[0_0_40px_rgba(225,29,72,0.4)] animate-pulse border border-white/20">
                            Massive $3 Launch Offer
                         </div>
                    </motion.div>
                    
                    <motion.div 
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="inline-flex items-center gap-2 px-6 py-2 bg-primary/10 border border-primary/20 rounded-full text-primary mb-6"
                    >
                        <Sparkles className="w-4 h-4 animate-pulse" />
                        <span className="text-[10px] font-black uppercase tracking-[0.3em]">Quantum Accelerators</span>
                    </motion.div>
                    
                    <motion.h2 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-5xl md:text-7xl font-black text-white tracking-tighter mb-8 leading-none"
                    >
                        Our <span className="inline-block text-transparent bg-clip-text bg-gradient-to-r from-[#39FF14] via-[#0FF0FC] to-[#1F51FF] italic pr-8 -mr-6">Services</span>
                    </motion.h2>
                    
                    <motion.p 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-xl text-slate-400 max-w-2xl mx-auto font-medium"
                    >
                        Choose the perfect neural plan to accelerate your career journey with big discounted access.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group relative"
                        >
                            {/* Card Hover Glow */}
                            <div className="absolute -inset-1 bg-gradient-to-r from-primary/50 to-indigo-500/50 rounded-[44px] blur-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-500" />
                            
                            <div className={`h-full bg-white/5 backdrop-blur-3xl border ${service.isPremium ? "border-primary/40 shadow-[0_0_40px_rgba(59,130,246,0.1)]" : "border-white/5"} rounded-[40px] p-10 flex flex-col relative overflow-hidden transition-all duration-500 hover:translate-y-[-8px]`}>
                                {service.isPremium && (
                                    <div className="absolute top-6 right-6">
                                        <div className="px-4 py-1.5 bg-primary text-slate-950 text-[9px] font-black uppercase tracking-[0.2em] rounded-full shadow-lg shadow-primary/20">
                                            Premium
                                        </div>
                                    </div>
                                )}

                                {/* Icon Engineering */}
                                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.accent} p-[1px] mb-8 shadow-xl shadow-indigo-500/10`}>
                                    <div className="w-full h-full bg-[#020617] rounded-2xl flex items-center justify-center">
                                        <service.icon className="w-8 h-8 text-white" />
                                    </div>
                                </div>

                                <h3 className="text-2xl font-black text-white tracking-tight mb-4 uppercase">{service.title}</h3>
                                <p className="text-slate-400 font-medium text-sm leading-relaxed mb-8 flex-grow">
                                    {service.description}
                                </p>

                                {/* Pricing Module */}
                                <div className="mb-10">
                                    <div className="flex items-baseline gap-3">
                                        {service.originalPrice && (
                                            <span className="text-slate-500 font-bold line-through text-lg decoration-red-500/50 decoration-2">
                                                ${service.originalPrice}
                                            </span>
                                        )}
                                        <div className="flex items-baseline gap-1">
                                            <span className="text-4xl font-black bg-gradient-to-r from-white to-white/60 bg-clip-text text-transparent italic">
                                                {service.price === "Free" ? "Free" : `$${service.price}`}
                                            </span>
                                            {service.period && <span className="text-sm font-black text-slate-500 uppercase tracking-widest">{service.period}</span>}
                                        </div>
                                    </div>
                                    {service.price !== "Free" && (
                                        <div className="text-[10px] font-black text-emerald-400 uppercase tracking-[0.2em] mt-2 animate-pulse">
                                            Special Discount Active
                                        </div>
                                    )}
                                </div>

                                {/* Feature Protocol */}
                                <div className="space-y-4 mb-10">
                                    {service.features.map((feature, i) => (
                                        <div key={i} className="flex items-center gap-3 group/item">
                                            <div className="w-6 h-6 rounded-lg bg-emerald-500/10 flex items-center justify-center border border-emerald-500/20 group-hover/item:scale-110 transition-transform">
                                                <Check className="w-3.5 h-3.5 text-emerald-400" />
                                            </div>
                                            <span className="text-[11px] font-bold text-slate-300 uppercase tracking-wide group-hover/item:text-white transition-colors">{feature}</span>
                                        </div>
                                    ))}
                                </div>

                                <Button 
                                    onClick={() => handleServiceClick(service.title)}
                                    className={`w-full h-16 rounded-[24px] font-black text-xs uppercase tracking-[0.2em] transition-all duration-300 shadow-xl shadow-indigo-500/10 hover:scale-[1.02] active:scale-95 text-white border-0 ${
                                    service.isPremium 
                                    ? "bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-400 hover:to-purple-500" 
                                    : service.title === "AI Job Search"
                                    ? "bg-[#2563EB] hover:bg-blue-600"
                                    : "bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-400 hover:to-indigo-500"
                                }`}>
                                    Get Started
                                </Button>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Secure Deployment Bar */}
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mt-20 p-8 bg-white/[0.02] border border-white/5 rounded-[40px] flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left"
                >
                    <div className="flex items-center gap-6">
                        <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center border border-primary/20">
                            <Cpu className="w-8 h-8 text-primary" />
                        </div>
                        <div>
                            <div className="text-lg font-black text-white tracking-tight uppercase">Infrastructure Ready</div>
                            <div className="text-xs font-bold text-slate-500 mt-1 uppercase tracking-widest">All services optimized for ATS Quantum V2.0</div>
                        </div>
                    </div>
                    <div className="flex gap-4">
                        <div className="flex items-center gap-4 text-[9px] font-black text-primary/50 uppercase tracking-[0.2em]">
                             <Shield className="w-4 h-4" />
                             <span>AES-256 Encryption active</span>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default ServicesSection;
