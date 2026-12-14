import {
    Code,
    Palette,
    TrendingUp,
    Headphones,
    Building2,
    Stethoscope,
    GraduationCap,
    Truck,
    ArrowRight,
    Cpu,
    Box,
    Layers,
    Activity,
    Globe,
    Zap
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

const JobCategories = () => {
    const navigate = useNavigate();
    const categories = [
        {
            icon: Cpu,
            name: "Neural Dev",
            count: "1.2k+ Nodes",
            color: "from-blue-500 to-indigo-600",
        },
        {
            icon: Palette,
            name: "Visual Design",
            count: "840+ Nodes",
            color: "from-rose-500 to-pink-600",
        },
        {
            icon: Activity,
            name: "Growth Engine",
            count: "2.1k+ Nodes",
            color: "from-emerald-500 to-[#39FF14]",
        },
        {
            icon: Headphones,
            name: "Support Core",
            count: "3.5k+ Nodes",
            color: "from-amber-500 to-orange-600",
        },
        {
            icon: Building2,
            name: "FinChain Ops",
            count: "1.5k+ Nodes",
            color: "from-sky-500 to-blue-600",
        },
        {
            icon: Stethoscope,
            name: "BioHealth",
            count: "920+ Nodes",
            color: "from-red-500 to-rose-600",
        },
        {
            icon: GraduationCap,
            name: "EdQuantum",
            count: "1.1k+ Nodes",
            color: "from-indigo-500 to-purple-600",
        },
        {
            icon: Box,
            name: "Fleet Logistics",
            count: "2.8k+ Nodes",
            color: "from-slate-500 to-slate-700",
        },
    ];

    return (
        <section className="py-32 bg-[#020617] relative overflow-hidden" id="categories">
            {/* Background Decor */}
            <div className="absolute inset-0 pointer-events-none opacity-20">
                <div className="absolute top-1/2 left-0 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[140px] -translate-x-1/2" />
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-10">
                    <motion.div 
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                        className="max-w-3xl space-y-6"
                    >
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#39FF14]/10 rounded-full text-[10px] font-black uppercase tracking-widest text-[#39FF14] border border-[#39FF14]/20">
                            <Layers className="w-3 h-3" />
                            Global Talent Clusters
                        </div>
                        <h2 className="text-4xl md:text-7xl font-black text-white leading-[0.9] tracking-tighter mb-8 max-w-2xl">
                            Filter by <span className="inline-block text-transparent bg-clip-text bg-gradient-to-r from-[#39FF14] via-[#0FF0FC] to-[#1F51FF] italic pr-8 -mr-6">Specialized</span> Nodes.
                        </h2>
                        <p className="text-xl text-slate-400 font-medium leading-relaxed">
                            Explore thousands of high-yield opportunities curated specifically for your <span className="text-white font-bold">professional domain.</span>
                        </p>
                    </motion.div>
                    
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                    >
                        <Button 
                            variant="ghost" 
                            className="h-16 px-8 text-primary font-black hover:bg-primary/10 group hidden md:flex rounded-2xl border border-transparent hover:border-primary/20 transition-all uppercase tracking-widest text-xs" 
                            onClick={() => navigate("/jobs")}
                        >
                            Scan all 40+ Clusters 
                            <ArrowRight className="ml-3 w-5 h-5 group-hover:translate-x-2 transition-transform" />
                        </Button>
                    </motion.div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {categories.map((cat, idx) => (
                        <motion.div 
                            key={cat.name}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: idx * 0.1 }}
                            viewport={{ once: true }}
                            onClick={() => navigate(`/jobs?category=${encodeURIComponent(cat.name)}`)}
                            className="group p-10 rounded-[48px] bg-white/[0.02] border border-white/5 backdrop-blur-3xl transition-all duration-500 hover:bg-white/[0.04] hover:shadow-[0_40px_80px_rgba(0,0,0,0.5)] hover:border-primary/30 cursor-pointer relative overflow-hidden"
                        >
                            <div className={`w-16 h-16 rounded-[24px] bg-gradient-to-br ${cat.color} flex items-center justify-center mb-8 shadow-2xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`}>
                                <cat.icon className="w-8 h-8 text-white fill-white/20" />
                            </div>
                            <h3 className="text-2xl font-black text-white mb-2 group-hover:text-primary transition-colors tracking-tight leading-none">{cat.name}</h3>
                            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 mb-10">{cat.count}</p>
                            
                            <div className="flex items-center gap-3 text-primary font-black text-[10px] uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all transform translate-y-4 group-hover:translate-y-0">
                                Open Stack <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </div>

                            {/* Inner Accent Line */}
                            <div className={`absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r ${cat.color} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left`} />
                        </motion.div>
                    ))}
                </div>
                
                <div className="mt-16 md:hidden">
                    <Button className="w-full h-18 bg-white/[0.05] text-white font-black border border-white/10 hover:bg-white/10 rounded-2xl text-lg uppercase tracking-widest" onClick={() => navigate("/jobs")}>
                        View All Categories
                    </Button>
                </div>
            </div>

            {/* Grain Overlay */}
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] pointer-events-none" />
        </section>
    );
};

export default JobCategories;
