import { Button } from "@/components/ui/button";
import { Search, MapPin, ArrowUpRight, Sparkles, Cpu } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import NeuralMosaicVisual from "./NeuralMosaicVisual";

const Hero = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [locationQuery, setLocationQuery] = useState("");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleSearch = () => {
    const queryParams = new URLSearchParams();
    if (searchQuery) queryParams.set("title", searchQuery);
    if (locationQuery) queryParams.set("location", locationQuery);
    navigate(`/jobs?${queryParams.toString()}`);
  };

  return (
    <section className="relative min-h-[92vh] flex flex-col justify-center pt-32 pb-20 px-4 sm:px-8 overflow-hidden selection:bg-cyan-400/30">
      {/* Ambient Volumetric Teal Lighting */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        <div
          className="absolute top-[5%] left-[5%] w-[520px] h-[520px] rounded-full blur-[150px]"
          style={{ background: "radial-gradient(circle, rgba(34, 211, 238, 0.16) 0%, transparent 70%)" }}
        />
        <div
          className="absolute bottom-[5%] right-[8%] w-[560px] h-[560px] rounded-full blur-[150px]"
          style={{ background: "radial-gradient(circle, rgba(14, 165, 233, 0.18) 0%, transparent 70%)" }}
        />
      </div>

      <div
        className={`container mx-auto relative z-10 transition-all duration-1000 ${
          mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
        }`}
      >
        {/* Main Asymmetric Glassmorphic Hero Stage */}
        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Hero Glass Panel */}
          <div className="lg:col-span-6 glass-panel rounded-[32px] p-8 sm:p-10 relative z-20">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-400/10 border border-cyan-400/30 text-cyan-300 text-[10px] font-bold uppercase tracking-[0.2em] mb-6">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse shadow-[0_0_8px_#22d3ee]" />
              Neural Career Indexing • Live
            </div>

            <h1 className="text-white text-[clamp(2.2rem,4.6vw,3.8rem)] font-black leading-[1.06] tracking-tight mb-5 uppercase">
              AI-Driven Jobs &amp;{" "}
              <span className="text-cyan-400 text-neon-cyan block sm:inline">Career Match.</span>
            </h1>

            <p className="text-slate-300 text-base sm:text-lg max-w-xl mb-8 font-medium leading-relaxed">
              Direct indexing of <span className="text-white font-bold">165+ verified PSU, Tech &amp; Remote roles</span>{" "}
              including WAPCOS, BEL, AMTRON, and global engineering teams—matched with AI precision.
            </p>

            {/* Primary Dual CTA Row */}
            <div className="flex flex-wrap items-center gap-4 mb-8">
              <Button
                onClick={() => navigate("/jobs")}
                className="glass-btn-cyan h-12 px-7 rounded-xl text-cyan-200 font-bold text-xs uppercase tracking-[0.16em] transition-all hover:scale-[1.03]"
              >
                View Live Jobs
                <ArrowUpRight className="w-4 h-4 ml-2" />
              </Button>
              <Button
                onClick={() => navigate("/ats-analyzer")}
                variant="outline"
                className="h-12 px-7 rounded-xl border-white/15 bg-white/[0.04] hover:bg-white/[0.1] text-white font-bold text-xs uppercase tracking-[0.16em] transition-all"
              >
                <Sparkles className="w-4 h-4 mr-2 text-cyan-300" />
                AI ATS Scanner
              </Button>
            </div>

            {/* Compact Glass Search Bar */}
            <div className="bg-[#030912]/70 border border-cyan-400/20 rounded-2xl p-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
              <div className="flex items-center flex-[1.2] min-w-0 px-3 py-2 border-b sm:border-b-0 sm:border-r border-white/10">
                <Search className="w-4 h-4 text-cyan-400 mr-2.5 shrink-0" />
                <input
                  type="text"
                  placeholder="Role or skill..."
                  className="bg-transparent border-none outline-none text-white placeholder:text-slate-400 w-full min-w-0 font-semibold text-sm"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                />
              </div>

              <div className="flex items-center flex-1 min-w-0 px-3 py-2">
                <MapPin className="w-4 h-4 text-cyan-400 mr-2.5 shrink-0" />
                <input
                  type="text"
                  placeholder="City or Remote"
                  className="bg-transparent border-none outline-none text-white placeholder:text-slate-400 w-full min-w-0 font-semibold text-sm"
                  value={locationQuery}
                  onChange={(e) => setLocationQuery(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                />
              </div>

              <Button
                onClick={handleSearch}
                className="h-11 px-6 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-[#030912] font-black text-xs uppercase tracking-[0.14em] shadow-[0_0_20px_rgba(34,211,238,0.4)] shrink-0"
              >
                Search
              </Button>
            </div>
          </div>

          {/* Right Overlapping 3D Spatial Stage (Neural Mosaic Silhouette + Floating Glass Telemetry Cards) */}
          <div className="lg:col-span-6 relative min-h-[420px] flex items-center justify-center" style={{ perspective: "1100px" }}>
            {/* Main Frosted Backdrop Card with Neural Code Silhouette */}
            <motion.div
              initial={{ opacity: 0, rotateY: -8, y: 12 }}
              animate={{ opacity: 1, rotateY: -6, y: 0 }}
              transition={{ duration: 0.9 }}
              className="glass-panel rounded-[32px] p-6 w-full max-w-[480px] relative overflow-hidden"
              style={{ transformStyle: "preserve-3d" }}
            >
              <div className="flex items-center gap-3 mb-2">
                <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-cyan-300 flex items-center gap-2">
                  <Cpu className="w-3.5 h-3.5" />
                  Neural Talent Matrix
                </span>
                <span className="text-[10px] font-mono text-slate-400 px-2 py-0.5 rounded-full bg-white/5 border border-white/10">v2.6 LIVE</span>
              </div>
              <NeuralMosaicVisual />
            </motion.div>

            {/* Floating Glass Card 1: Live PSU Highlight (top-right overlap) */}
            <motion.div
              animate={{ y: [-6, 6, -6] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              onClick={() => navigate("/jobs/JB-WAPCOS-TPI-RDSS-2026-12")}
              className="hidden sm:block cursor-pointer glass-panel rounded-2xl p-4 w-[220px] absolute -top-8 right-0 xl:-right-4 z-30 hover:border-cyan-300/60 transition-colors"
              style={{ transform: "translateZ(60px) rotateY(-8deg)" }}
            >
              <div className="text-[10px] font-mono uppercase tracking-widest text-cyan-300 mb-1">Featured PSU</div>
              <div className="text-sm font-black text-white leading-snug">WAPCOS Limited</div>
              <div className="text-xs text-slate-300 mt-0.5">184 Technical Posts</div>
              <div className="mt-3 flex items-center justify-between text-[11px] font-bold text-cyan-300">
                <span>₹18K–₹1.45L/mo</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </div>
            </motion.div>

            {/* Floating Glass Card 2: AI Match Telemetry Bars (bottom-right overlap) */}
            <motion.div
              animate={{ y: [6, -6, 6] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              className="hidden sm:block glass-panel rounded-2xl p-4 w-[265px] absolute -bottom-3 right-2 xl:right-4 z-30"
              style={{ transform: "translateZ(80px) rotateY(-6deg)" }}
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-[11px] font-bold text-white uppercase tracking-wider">ATS Match Telemetry</span>
                <span className="text-xs font-mono font-bold text-cyan-300">96%</span>
              </div>
              <div className="space-y-2.5">
                {[
                  { label: "Cloud & DevOps", pct: "94%" },
                  { label: "Civil & PSU Eng.", pct: "88%" },
                ].map((bar) => (
                  <div key={bar.label} className="space-y-1">
                    <div className="flex justify-between text-[10px] text-slate-300 font-medium">
                      <span>{bar.label}</span>
                      <span className="font-mono text-cyan-300">{bar.pct}</span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-sky-400 shadow-[0_0_10px_rgba(34,211,238,0.8)]"
                        style={{ width: bar.pct }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
