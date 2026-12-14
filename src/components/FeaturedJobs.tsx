import { Link } from "react-router-dom";
import { MapPin, Building2, Clock, DollarSign, Briefcase, ArrowRight, Loader2, ExternalLink, Share2, Sparkles, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ShareMenu } from "./ShareMenu";
import { Badge } from "@/components/ui/badge";
import { useJobs } from "@/hooks/useJobs";
import { useExternalJobs } from "@/hooks/useExternalJobs";
import { sampleJobs } from "@/data/sampleJobs";
import type { Job } from "@/services/jobService";
import { Tables } from "@/integrations/supabase/types";
import { motion } from "framer-motion";

type ExternalJob = Tables<"external_jobs">;

const FeaturedJobs = () => {
  const { jobs: dbJobs, loading } = useJobs();
  const { jobs: externalJobs, loading: loadingExternal } = useExternalJobs(5);

  const getEmploymentTypeLabel = (type: string | null) => {
    if (!type) return "Full Spectrum";
    const labels: Record<string, string> = {
      FULL_TIME: "Full Spectrum",
      PART_TIME: "Node Link",
      CONTRACTOR: "Contractual",
      TEMPORARY: "Short Burst",
      INTERN: "Initiate",
    };
    return labels[type] || type;
  };

  const renderDbJobs = (jobs: any[]) => {
    return jobs.slice(0, 6).map((rawJob, index) => {
      const job = {
        id: rawJob.id,
        title: rawJob.title,
        company: rawJob.company_name || rawJob.company || "Unknown Node",
        logo: rawJob.company_logo || rawJob.logo,
        type: rawJob.employment_type || rawJob.type,
        posted: rawJob.posted || rawJob.posted_at || "Live Now",
        location: rawJob.location || rawJob.address_locality || "Global Node"
      } as Job;

      const jobUrl = `/jobs/${job.id}`;
      const shareTitle = `${job.title} at ${job.company}`;

      return (
        <motion.div 
            key={job.id} 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="group flex flex-col bg-white/[0.02] border border-white/5 rounded-[40px] p-8 transition-all duration-500 hover:bg-white/[0.04] hover:shadow-[0_40px_80px_rgba(0,0,0,0.5)] hover:border-primary/20 hover:-translate-y-2 backdrop-blur-3xl relative overflow-hidden"
        >
          <div className="flex justify-between items-start mb-10">
            <div className="w-16 h-16 rounded-[24px] bg-white/5 border border-white/5 p-3 flex items-center justify-center transition-all duration-500 group-hover:scale-110 group-hover:bg-white/10 group-hover:border-white/10 shadow-2xl">
              {job.logo && job.logo.startsWith("http") ? (
                <img src={job.logo} alt={job.company ?? ""} className="w-full h-full object-contain filter brightness-110" />
              ) : (
                <span className="text-2xl">{job.logo || "🏢"}</span>
              )}
            </div>
            <ShareMenu 
                url={jobUrl}
                title={shareTitle}
                variant="ghost"
                iconOnly
                className="h-12 w-12 p-0 text-slate-500 hover:text-primary hover:bg-primary/10 rounded-2xl border border-transparent hover:border-primary/20 transition-all"
            />
          </div>

          <div className="flex-1">
            <div className="flex items-center gap-3 mb-4">
                <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20 px-4 py-1 rounded-full text-[9px] font-black uppercase tracking-widest">
                    {getEmploymentTypeLabel(job.type)}
                </Badge>
                <div className="flex items-center gap-1.5 text-slate-500 text-[10px] font-black uppercase tracking-widest">
                    <Clock className="w-3 h-3" />
                    <span>{job.posted}</span>
                </div>
            </div>
            <h3 className="text-2xl font-black text-white line-clamp-1 mb-2 group-hover:text-primary transition-colors leading-tight tracking-tight">
              {job.title}
            </h3>
            <p className="text-slate-400 font-bold text-sm mb-8">{job.company}</p>
          </div>

          <div className="pt-8 border-t border-white/5 flex items-center justify-between">
            <div className="flex items-center gap-3 text-slate-400">
                <div className="p-2 rounded-xl bg-white/5 border border-white/5">
                    <MapPin className="w-4 h-4 text-primary" />
                </div>
                <span className="text-[10px] font-black uppercase tracking-widest leading-none">{job.location}</span>
            </div>
            <Button size="sm" asChild variant="ghost" className="text-primary font-black hover:bg-primary/10 hover:text-primary rounded-2xl px-6 h-12 border border-transparent hover:border-primary/20 transition-all uppercase tracking-widest text-[10px]">
              <Link to={jobUrl}>View Details</Link>
            </Button>
          </div>
          
          {/* Inner Glow */}
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
        </motion.div>
      );
    });
  };

  const renderSampleJobs = (jobs: typeof sampleJobs) => {
    return jobs.slice(0, 6).map((job, index) => {
      const jobUrl = `/jobs/${job.id}`;
      const shareTitle = `${job.title} at ${job.hiringOrganization.name}`;

      return (
        <motion.div 
            key={job.id} 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="group flex flex-col bg-white/[0.02] border border-white/5 rounded-[40px] p-8 transition-all duration-500 hover:bg-white/[0.04] hover:shadow-[0_40px_80px_rgba(0,0,0,0.5)] hover:border-primary/20 hover:-translate-y-2 backdrop-blur-3xl relative overflow-hidden"
        >
          <div className="flex justify-between items-start mb-10">
            <div className="w-16 h-16 rounded-[24px] bg-white/5 border border-white/5 p-3 flex items-center justify-center transition-all duration-500 group-hover:scale-110 group-hover:bg-white/10 group-hover:border-white/10 shadow-2xl">
                <span className="text-2xl">{job.hiringOrganization.logo || "🏢"}</span>
            </div>
            <ShareMenu 
                url={jobUrl}
                title={shareTitle}
                variant="ghost"
                iconOnly
                className="h-12 w-12 p-0 text-slate-500 hover:text-primary hover:bg-primary/10 rounded-2xl border border-transparent hover:border-primary/20 transition-all"
            />
          </div>

          <div className="flex-1">
            <div className="flex items-center gap-3 mb-4">
                <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20 px-4 py-1 rounded-full text-[9px] font-black uppercase tracking-widest">
                    {getEmploymentTypeLabel(job.employmentType)}
                </Badge>
                <div className="flex items-center gap-1.5 text-slate-500 text-[10px] font-black uppercase tracking-widest">
                    <Clock className="w-3 h-3" />
                    <span>Protocol Live</span>
                </div>
            </div>
            <h3 className="text-2xl font-black text-white line-clamp-1 mb-2 group-hover:text-primary transition-colors leading-tight tracking-tight">
              {job.title}
            </h3>
            <p className="text-slate-400 font-bold text-sm mb-8">{job.hiringOrganization.name}</p>
          </div>

          <div className="pt-8 border-t border-white/5 flex items-center justify-between">
            <div className="flex items-center gap-3 text-slate-400">
                <div className="p-2 rounded-xl bg-white/5 border border-white/5">
                    <MapPin className="w-4 h-4 text-primary" />
                </div>
                <span className="text-[10px] font-black uppercase tracking-widest leading-none">{job.jobLocation.addressLocality}</span>
            </div>
            <Button size="sm" asChild variant="ghost" className="text-primary font-black hover:bg-primary/10 hover:text-primary rounded-2xl px-6 h-12 border border-transparent hover:border-primary/20 transition-all uppercase tracking-widest text-[10px]">
              <Link to={jobUrl}>View Details</Link>
            </Button>
          </div>
          
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
        </motion.div>
      );
    });
  };

  return (
    <section id="jobs" className="py-32 bg-[#020617] relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[20%] left-[-10%] w-[600px] h-[600px] bg-primary/5 rounded-full blur-[140px]" />
        <div className="absolute bottom-[20%] right-[-10%] w-[600px] h-[600px] bg-blue-600/5 rounded-full blur-[140px]" />
      </div>

      <div className="container px-6 mx-auto relative z-10">
        <div className="flex flex-col items-center text-center mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#39FF14]/10 rounded-full text-[10px] font-black uppercase tracking-widest text-[#39FF14] border border-[#39FF14]/20">
                <Sparkles className="w-3 h-3" />
                High-Yield Opportunities
            </div>
            <h2 className="text-4xl md:text-7xl font-black mb-8 text-white leading-[0.9] tracking-tighter max-w-4xl mx-auto">
              Hand-Picked <span className="inline-block text-transparent bg-clip-text bg-gradient-to-r from-[#39FF14] via-[#0FF0FC] to-[#1F51FF] italic pr-8 -mr-6">Premium</span> Roles.
            </h2>
            <p className="text-xl text-slate-400 max-w-2xl font-medium leading-relaxed mx-auto">
              Verified remote nodes from elite recruiters, curated specially for the world's <span className="text-white font-bold">top-tier engineering talent.</span>
            </p>
          </motion.div>
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-32 space-y-8">
            <div className="relative">
                <Loader2 className="w-16 h-16 text-primary animate-spin" />
                <Zap className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 text-primary animate-pulse" />
            </div>
            <p className="text-[11px] font-black uppercase tracking-[0.3em] text-slate-500 animate-pulse">Searching jobs database...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {dbJobs.length > 0 ? renderDbJobs(dbJobs) : renderSampleJobs(sampleJobs)}
          </div>
        )}

        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="mt-24 flex justify-center"
        >
            <Button asChild size="lg" className="h-20 px-16 bg-white text-black hover:bg-slate-100 font-black rounded-[24px] shadow-2xl hover:scale-105 active:scale-95 transition-all text-xl group relative overflow-hidden">
                <Link to="/jobs">
                    View All Jobs 
                    <ArrowRight className="ml-4 w-6 h-6 group-hover:translate-x-2 transition-transform" />
                </Link>
            </Button>
        </motion.div>
      </div>
      
      {/* Grain Overlay */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] pointer-events-none" />
    </section>
  );
};

export default FeaturedJobs;
