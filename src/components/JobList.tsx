import { useState, useEffect } from "react";
import { formatDistanceToNow } from "date-fns";
import { MapPin, Building2, Timer, DollarSign, Briefcase, Search, Loader2, Sparkles, ArrowUpRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useJobs } from "@/hooks/useJobs";
import { toast } from "sonner";
import { ShareMenu } from "./ShareMenu";
import { useAuth } from "@/hooks/useAuth";
import { useNavigate, Link, useSearchParams } from "react-router-dom";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

interface JobListProps {
    title?: string;
    initialSearch?: string;
    showSearch?: boolean;
}

export const JobList = ({ 
    title = "Recommended for you", 
    initialSearch = "", 
    showSearch = true 
}: JobListProps) => {
    const [searchParams] = useSearchParams();
    const experience = searchParams.get('experience') || "Any";
    const location = searchParams.get('location') || "Any";
    const qualification = searchParams.get('qualification') || "Any";

    const [searchQuery, setSearchQuery] = useState(initialSearch);
    const [debouncedQuery, setDebouncedQuery] = useState(initialSearch);
    
    const { jobs, loading, error } = useJobs({
        search: debouncedQuery,
        experience,
        location,
        qualification
    });

    const { user } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedQuery(searchQuery);
        }, 500);

        return () => clearTimeout(timer);
    }, [searchQuery]);

    const handleApply = (url: string) => {
        if (!user) {
            toast.error("Login Required", {
                description: "You must be logged in to apply for jobs."
            });
            navigate("/login");
            return;
        }
        window.open(url, '_blank');
    };

    const isNewJob = (createdAt: string) => {
        const date = new Date(createdAt);
        const dayDifference = (new Date().getTime() - date.getTime()) / (1000 * 3600 * 24);
        return dayDifference < 7;
    };

    const formatSalaryBadge = (job: {
        salary_min: number | null;
        salary_max: number | null;
        salary_currency: string | null;
        salary_unit: string | null;
    }) => {
        if (!job.salary_min && !job.salary_max) return "Competitive";
        const currency = job.salary_currency || "USD";
        const unit = job.salary_unit === "MONTH" ? "/mo" : job.salary_unit === "HOUR" ? "/hr" : "";
        const formatVal = (val: number) => {
            if (currency === "INR") {
                if (val >= 100000 && job.salary_unit !== "MONTH") {
                    return `₹${(val / 100000).toFixed(1).replace(/\.0$/, "")}L`;
                }
                return `₹${val.toLocaleString("en-IN")}`;
            }
            if (currency === "USD") {
                return val >= 1000 ? `$${(val / 1000).toFixed(0)}k` : `$${val}`;
            }
            const prefix = currency === "AED" ? "AED " : currency === "GBP" ? "£" : currency === "EUR" ? "€" : `${currency} `;
            return `${prefix}${val.toLocaleString("en-US")}`;
        };
        if (job.salary_min && job.salary_max) {
            return `${formatVal(job.salary_min)} - ${formatVal(job.salary_max)}${unit}`;
        }
        return `${formatVal((job.salary_min || job.salary_max)! )}${unit}`;
    };

    if (error) {
        return (
            <div className="rounded-3xl border border-destructive/20 bg-destructive/10 p-8 text-center text-destructive backdrop-blur-xl">
                <Sparkles className="h-10 w-10 mx-auto mb-4 opacity-50" />
                <h3 className="text-xl font-bold mb-2">Something went wrong</h3>
                <p className="text-sm opacity-80 mb-4">Error loading jobs: {error}</p>
                <Button variant="outline" onClick={() => window.location.reload()}>Retry</Button>
            </div>
        );
    }

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
            <div className="flex flex-col space-y-6 md:flex-row md:items-end md:justify-between md:space-y-0 pb-2">
                <div className="space-y-1">
                    <h2 className="text-3xl font-black tracking-tighter text-white uppercase">{title}</h2>
                    <p className="text-sm text-slate-400 font-medium">
                        {loading ? (
                            <span className="flex items-center gap-2">
                                <Loader2 className="h-3 w-3 animate-spin" /> Searching jobs database...
                            </span>
                        ) : (
                            `We found ${jobs.length} jobs matching your search.`
                        )}
                    </p>
                </div>

                {showSearch && (
                    <div className="relative w-full md:w-96 group">
                        <div className="absolute inset-0 bg-[#39FF14]/5 rounded-[20px] blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-500 group-focus-within:text-[#39FF14] transition-colors z-10" />
                        <Input
                            placeholder="Search jobs, skills, or companies..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="h-14 pl-12 pr-4 rounded-[20px] border-white/10 bg-white/5 text-white backdrop-blur-xl shadow-sm focus:shadow-md transition-all relative z-0"
                        />
                    </div>
                )}
            </div>

            {loading ? (
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2">
                    {[1, 2, 3, 4].map((i) => (
                        <Card key={i} className="h-64 rounded-[32px] border-slate-100 bg-white dark:bg-slate-900/50 flex flex-col items-center justify-center space-y-4 shadow-sm animate-pulse">
                            <div className="w-16 h-16 rounded-full bg-slate-100 dark:bg-slate-800" />
                            <div className="w-48 h-4 bg-slate-100 dark:bg-slate-800 rounded-full" />
                            <div className="w-32 h-3 bg-slate-100 dark:bg-slate-800 rounded-full" />
                        </Card>
                    ))}
                </div>
            ) : jobs.length === 0 ? (
                <div className="flex h-96 flex-col items-center justify-center rounded-[40px] border-2 border-dashed border-white/10 bg-white/[0.02] p-12 text-center text-slate-400 backdrop-blur-sm">
                    <div className="w-20 h-20 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shadow-lg mb-6">
                        <Briefcase className="h-10 w-10 text-slate-400" />
                    </div>
                    <h3 className="text-2xl font-black tracking-tight text-white">No matching jobs</h3>
                    <p className="text-slate-400 max-w-sm mt-2 font-medium">We couldn't find any results for your search. Try broadening your keywords or clearing filters.</p>
                    <Button 
                        variant="link" 
                        onClick={() => setSearchQuery("")}
                        className="mt-4 text-primary font-bold"
                    >
                        Clear search
                    </Button>
                </div>
            ) : (
                <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-2">
                    {jobs.map((job) => (
                        <Card 
                            key={job.id} 
                            className="group relative overflow-hidden transition-all duration-500 hover:shadow-2xl hover:shadow-primary/5 border-white/5 rounded-[32px] bg-white dark:bg-white/[0.03] hover:-translate-y-1 backdrop-blur-xl"
                        >
                            <CardContent className="p-8">
                                <div className="flex items-start justify-between mb-6">
                                    <div className="flex items-start gap-5">
                                        <Avatar className="h-16 w-16 p-2 rounded-2xl bg-white/5 border border-white/10 shadow-sm transition-transform group-hover:scale-110 duration-500">
                                            <AvatarImage src={job.company_logo || undefined} className="object-contain" />
                                            <AvatarFallback className="bg-primary/5 text-primary font-black uppercase">
                                                {job.company_name?.[0] || 'AI'}
                                            </AvatarFallback>
                                        </Avatar>
                                        <div className="space-y-1.5">
                                            <div className="flex items-center gap-3">
                                                <Link to={`/jobs/${job.id}`}>
                                                    <h3 className="text-xl font-black tracking-tight text-white group-hover:text-[#39FF14] transition-colors cursor-pointer">
                                                        {job.title}
                                                    </h3>
                                                </Link>
                                                {isNewJob(job.created_at) && (
                                                    <Badge className="bg-emerald-500/10 text-emerald-600 border-none font-black text-[10px] h-5 rounded-lg uppercase tracking-wider px-2">
                                                        New
                                                    </Badge>
                                                )}
                                            </div>
                                            <p className="text-slate-400 font-bold text-sm tracking-tight flex items-center gap-2">
                                                <span>{job.company_name}</span>
                                                <span className="w-1.5 h-1.5 rounded-full bg-slate-800" />
                                                <span className="flex items-center gap-1.5 underline decoration-slate-800 underline-offset-4 decoration-2 decoration-solid">
                                                {job.address_locality}
                                                </span>
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <ShareMenu 
                                            url={`/jobs/${job.id}`}
                                            title={`Check out this ${job.title} at ${job.company_name}`}
                                            className="h-10 w-10 p-0 rounded-xl bg-slate-50 hover:bg-slate-100 border-none shadow-none text-slate-600"
                                            iconOnly
                                        />
                                    </div>
                                </div>

                                <div className="flex flex-wrap gap-3 mb-8">
                                    <div className="flex items-center px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-[12px] font-bold text-slate-300 gap-2">
                                        <DollarSign className="w-3.5 h-3.5 text-slate-500" />
                                        {formatSalaryBadge(job)}
                                    </div>
                                    <div className="flex items-center px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-[12px] font-bold text-slate-300 gap-2">
                                        <Timer className="w-3.5 h-3.5 text-slate-500" />
                                        {job.employment_type?.replace('_', ' ').toLowerCase()}
                                    </div>
                                    <div className="flex items-center px-4 py-2 rounded-xl bg-[#39FF14]/10 text-[12px] font-black text-[#39FF14] gap-2 capitalize">
                                        #{job.employment_type?.split('_')[0].toLowerCase()}
                                    </div>
                                </div>

                                <div className="flex items-center justify-between pt-6 border-t border-white/5">
                                    <div className="flex items-center gap-4">
                                        <span className="text-[11px] font-black text-slate-500 uppercase tracking-widest">
                                            {(() => {
                                                try {
                                                    return job.created_at && !isNaN(new Date(job.created_at).getTime())
                                                        ? formatDistanceToNow(new Date(job.created_at), { addSuffix: true })
                                                        : 'Recently';
                                                } catch (e) {
                                                    return 'Recently';
                                                }
                                            })()}
                                        </span>
                                    </div>
                                    <Button
                                        onClick={() => job.company_website && handleApply(job.company_website)}
                                        disabled={!job.company_website}
                                        className="h-12 px-8 rounded-2xl bg-[#39FF14] hover:bg-[#2edf0d] text-black font-black tracking-tight transition-all gap-2 shadow-lg shadow-[#39FF14]/10"
                                    >
                                        Apply Now
                                        <ArrowUpRight className="w-4 h-4" />
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            )}
        </div>
    );
};

