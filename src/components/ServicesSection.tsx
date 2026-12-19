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
        <section id="services" className="relative py-24 overflow-hidden selection:bg-cyan-400/30">
            <div className="container relative z-10 mx-auto px-6 sm:px-10">
                <div className="text-center mb-16 relative">
                    <motion.div 
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="inline-flex items-center gap-2 px-5 py-1.5 bg-cyan-400/10 border border-cyan-400/30 rounded-full text-cyan-300 mb-5"
                    >
                        <Sparkles className="w-3.5 h-3.5 animate-pulse" />
                        <span className="text-[10px] font-bold uppercase tracking-[0.24em]">Career Accelerators • Launch Access</span>
                    </motion.div>
                    
                    <motion.h2 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-6xl font-black text-white tracking-tight mb-5 leading-none"
                    >
                        Intelligent <span className="text-cyan-400 text-neon-cyan italic">Services</span>
                    </motion.h2>
                    
                    <motion.p 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto font-medium"
                    >
                        Frosted glassmorphic tools engineered to match your skills, optimize ATS scores, and accelerate hiring.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group relative"
                        >
                            <div className={`h-full glass-card rounded-[28px] p-8 flex flex-col relative overflow-hidden transition-all duration-500 hover:-translate-y-2 ${service.isPremium ? "border-cyan-400/45 shadow-[0_0_40px_rgba(34,211,238,0.14)]" : ""}`}>
                                {service.isPremium && (
                                    <div className="absolute top-6 right-6">
                                        <div className="px-3.5 py-1 bg-cyan-400 text-[#030912] text-[9px] font-black uppercase tracking-[0.2em] rounded-full shadow-[0_0_15px_rgba(34,211,238,0.45)]">
                                            Popular
                                        </div>
                                    </div>
                                )}

                                {/* Icon Engineering */}
                                <div className="w-14 h-14 rounded-2xl bg-cyan-400/10 border border-cyan-400/30 flex items-center justify-center mb-6 shadow-[0_0_20px_rgba(34,211,238,0.15)]">
                                    <service.icon className="w-7 h-7 text-cyan-300" />
                                </div>

                                <h3 className="text-xl font-black text-white tracking-tight mb-3 uppercase">{service.title}</h3>
                                <p className="text-slate-300 font-medium text-sm leading-relaxed mb-6 flex-grow">
                                    {service.description}
                                </p>

                                {/* Pricing Module */}
                                <div className="mb-8">
                                    <div className="flex items-baseline gap-3">
                                        {service.originalPrice && (
                                            <span className="text-slate-500 font-bold line-through text-base">
                                                ${service.originalPrice}
                                            </span>
                                        )}
                                        <div className="flex items-baseline gap-1">
                                            <span className="text-3xl font-black text-white">
                                                {service.price === "Free" ? "Free" : `$${service.price}`}
                                            </span>
                                            {service.period && <span className="text-xs font-bold text-cyan-300 uppercase tracking-widest">{service.period}</span>}
                                        </div>
                                    </div>
                                    {service.price !== "Free" && (
                                        <div className="text-[10px] font-bold text-cyan-300 uppercase tracking-[0.2em] mt-1.5">
                                            Launch Offer Active
                                        </div>
                                    )}
                                </div>

                                {/* Feature Protocol */}
                                <div className="space-y-3 mb-8">
                                    {service.features.map((feature, i) => (
                                        <div key={i} className="flex items-center gap-3 group/item">
                                            <div className="w-5 h-5 rounded-md bg-cyan-400/10 flex items-center justify-center border border-cyan-400/30">
                                                <Check className="w-3 h-3 text-cyan-300" />
                                            </div>
                                            <span className="text-xs font-semibold text-slate-300 group-hover/item:text-white transition-colors">{feature}</span>
                                        </div>
                                    ))}
                                </div>

                                <Button 
                                    onClick={() => handleServiceClick(service.title)}
                                    className={`w-full h-12 rounded-xl font-bold text-xs uppercase tracking-[0.16em] transition-all duration-300 ${
                                      service.isPremium
                                        ? "bg-cyan-400 hover:bg-cyan-300 text-[#030912] shadow-[0_0_25px_rgba(34,211,238,0.35)]"
                                        : "glass-btn-cyan text-cyan-200"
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
                    className="mt-14 p-6 glass-panel rounded-3xl flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left"
                >
                    <div className="flex items-center gap-5">
                        <div className="w-12 h-12 rounded-2xl bg-cyan-400/10 flex items-center justify-center border border-cyan-400/25">
                            <Cpu className="w-6 h-6 text-cyan-300" />
                        </div>
                        <div>
                            <div className="text-base font-black text-white tracking-tight uppercase">Infrastructure Ready</div>
                            <div className="text-xs font-semibold text-slate-400 mt-0.5 uppercase tracking-wider">Optimized for ATS Quantum V2.0</div>
                        </div>
                    </div>
                    <div className="flex items-center gap-3 text-[10px] font-bold text-cyan-300/80 uppercase tracking-[0.2em]">
                         <Shield className="w-4 h-4" />
                         <span>Encrypted Career Data</span>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default ServicesSection;
