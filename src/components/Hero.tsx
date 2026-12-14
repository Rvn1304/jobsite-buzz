import { Button } from "@/components/ui/button";
import { Search, MapPin, Briefcase, ChevronDown, Sparkles, CheckCircle2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";

const Hero = () => {
    const navigate = useNavigate();
    const { user, isRecruiter } = useAuth();
    const [searchQuery, setSearchQuery] = useState("");
    const [locationQuery, setLocationQuery] = useState("");
    const [experience, setExperience] = useState("Fresher");
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    const dashboardPath = isRecruiter ? "/recruiter-dashboard" : "/candidate/dashboard";

    const handleSearch = () => {
        const queryParams = new URLSearchParams();
        if (searchQuery) queryParams.set("title", searchQuery);
        if (locationQuery) queryParams.set("location", locationQuery);
        navigate(`/jobs?${queryParams.toString()}`);
    };

    return (
        <section className="relative min-h-[90vh] flex flex-col items-center justify-center pt-28 pb-16 px-6 overflow-hidden bg-[#020617] selection:bg-primary/30">
            {/* Background Accents (Cleaned up for Apna style) */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
                <div className="absolute top-[-10%] left-[10%] w-[50%] h-[50%] bg-[#39FF14]/15 rounded-full blur-[140px] animate-pulse" />
                <div className="absolute bottom-[-10%] right-[10%] w-[40%] h-[40%] bg-[#1F51FF]/10 rounded-full blur-[120px]" />
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 pointer-events-none" />
            </div>

            <div className={`container relative z-10 flex flex-col items-center text-center transition-all duration-1000 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                {/* System Online Banner */}
                <div className="inline-flex items-center gap-2 px-5 py-2 bg-[#39FF14]/10 border border-[#39FF14]/20 rounded-full text-[#39FF14] text-[10px] font-black uppercase tracking-[0.2em] mb-8 shadow-[0_0_20px_rgba(57,255,20,0.15)]">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#39FF14] animate-pulse" />
                    SYSTEM ONLINE: REAL-TIME JOB MATCHING
                </div>

                {/* Quantum-style Headline */}
                <h1 className="text-white text-[clamp(2.2rem,7.5vw,5.5rem)] font-black leading-[1.1] tracking-tight mb-6 max-w-[1000px] uppercase">
                    <span className="text-neon-white text-[#FBFFFF]">The Quantum</span> <span className="inline-block bg-clip-text text-transparent bg-gradient-to-r from-[#39FF14] via-[#0FF0FC] to-[#1F51FF] italic pr-8 -mr-6">Accelerated</span> <br /> Way To Get Hired.
                </h1>

                <p className="text-slate-400 text-lg md:text-xl max-w-[800px] mb-12 font-medium leading-relaxed">
                    Direct indexing of <span className="text-white font-bold">130k+ verified roles</span>. Our Career Engines use advanced logic to link you with opportunities that match your <span className="text-[#39FF14] italic font-semibold text-neon-green">highest potential.</span>
                </p>

                {/* Central Get Started Button */}
                <Button
                    onClick={() => navigate('/auth?mode=signup')}
                    size="lg"
                    className="h-16 px-12 bg-[#39FF14] hover:bg-[#2edf0d] text-black font-black text-lg rounded-[20px] transition-all hover:scale-[1.05] active:scale-[0.98] duration-300 flex items-center gap-2 shadow-[0_0_20px_rgba(57,255,20,0.4)] hover:shadow-[0_0_30px_rgba(57,255,20,0.6)] mb-16 uppercase tracking-wider"
                >
                    Get Started →
                </Button>

                {/* Unified Search Bar - Quantum Style */}
                <div className="w-full max-w-5xl bg-white/[0.02] backdrop-blur-3xl border border-white/5 rounded-[28px] p-3 shadow-2xl flex flex-col md:flex-row items-center transition-all hover:border-white/10 mb-8 gap-2">
                    
                    {/* Target Role */}
                    <div className="flex-1 w-full flex flex-col items-start px-6 py-3 border-b md:border-b-0 md:border-r border-white/5 group">
                        <span className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-500 mb-1.5">Target Role</span>
                        <div className="flex items-center w-full">
                            <Search className="w-5 h-5 text-[#39FF14] mr-3 shrink-0 transition-colors" />
                            <input
                                type="text"
                                placeholder="Software Engineer, ["
                                className="bg-transparent border-none outline-none text-white placeholder:text-slate-500 w-full font-bold text-base md:text-lg"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                            />
                        </div>
                    </div>

                    {/* Global Coordinates */}
                    <div className="flex-1 w-full flex flex-col items-start px-6 py-3 border-b md:border-b-0 md:border-r border-white/5 group">
                        <span className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-500 mb-1.5">Global Coordinates</span>
                        <div className="flex items-center w-full">
                            <MapPin className="w-5 h-5 text-[#0FF0FC] mr-3 shrink-0 transition-colors" />
                            <input
                                type="text"
                                placeholder="Bengaluru, Remote.."
                                className="bg-transparent border-none outline-none text-white placeholder:text-slate-500 w-full font-bold text-base md:text-lg"
                                value={locationQuery}
                                onChange={(e) => setLocationQuery(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                            />
                        </div>
                    </div>

                    {/* Execution Link */}
                    <div className="flex-1 w-full flex flex-col items-start px-6 py-3 relative group cursor-pointer">
                        <span className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-500 mb-1.5">Execution Link</span>
                        <div className="flex items-center w-full">
                            <Briefcase className="w-5 h-5 text-[#1F51FF] mr-3 shrink-0 transition-colors" />
                            <select 
                                value={experience}
                                onChange={(e) => setExperience(e.target.value)}
                                className="bg-transparent border-none outline-none text-white w-full font-bold text-base md:text-lg appearance-none cursor-pointer placeholder-slate-500 pr-8"
                            >
                                <option value="Fresher" className="bg-[#020617] text-white">Full Spectrum</option>
                                <option value="1 Year" className="bg-[#020617] text-white">Alpha Node</option>
                                <option value="2 Years" className="bg-[#020617] text-white">Beta Node</option>
                                <option value="3+ Years" className="bg-[#020617] text-white">Delta Node</option>
                            </select>
                            <ChevronDown className="w-4 h-4 text-slate-500 absolute right-6 pointer-events-none" />
                        </div>
                    </div>

                    <Button
                        size="lg"
                        className="w-full md:w-auto h-16 px-10 text-base bg-gradient-to-r from-[#1F51FF] to-[#0FF0FC] hover:from-[#1544e6] hover:to-[#0ddce7] text-white font-black rounded-[20px] transition-all duration-300 md:ml-2 hover:scale-[1.03] active:scale-[0.98] shadow-[0_0_25px_rgba(31,81,255,0.4)] hover:shadow-[0_0_35px_rgba(31,81,255,0.6)] uppercase tracking-wider shrink-0"
                        onClick={handleSearch}
                    >
                        Execute Scan
                    </Button>
                </div>
            </div>
        </section>
    );
};

export default Hero;

