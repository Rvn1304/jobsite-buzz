import { useState, useEffect } from "react";
import { useNavigate, Outlet } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { 
  Bell,
  Plus,
  Loader2,
  Trash2,
  Settings,
  LayoutDashboard,
  Shield,
  Sparkles,
  LogOut,
  ChevronRight,
  Menu,
  X,
  User,
  Zap,
  Clock
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import * as XLSX from "xlsx";
import { User as SupabaseUser } from "@supabase/supabase-js";
import { 
    SidebarInset, 
    SidebarProvider, 
    SidebarTrigger 
} from "@/components/Sidebar";
import AppSidebar from "@/components/AppSidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface Job {
  id: string;
  title: string;
  company_name: string;
  address_locality: string;
  employment_type: string;
  created_at: string;
}

interface UploadResult {
  success: number;
  failed: number;
  errors: string[];
}

interface RecruiterDashboardProps {
  user?: SupabaseUser;
}

export const RecruiterDashboard = ({ user: propUser }: RecruiterDashboardProps) => {
  const { user: authUser, profile, loading: authLoading, isRecruiter, signOut } = useAuth();
  const user = authUser || propUser;
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loadingJobs, setLoadingJobs] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [uploadResult, setUploadResult] = useState<UploadResult | null>(null);
  const navigate = useNavigate();
  const { toast } = useToast();

  useEffect(() => {
    if (!authLoading && !user) {
      navigate("/recruiter/auth");
    }
  }, [authLoading, user, navigate]);

  useEffect(() => {
    if (user && isRecruiter) {
      fetchJobs();
    }
  }, [user, isRecruiter]);

  const fetchJobs = async () => {
    try {
      const { data, error } = await supabase
        .from("jobs")
        .select("id, title, company_name, address_locality, employment_type, created_at")
        .eq("created_by", user?.id)
        .order("created_at", { ascending: false });

      if (error) throw error;
      setJobs(data || []);
    } catch (error: any) {
      toast({
        title: "Error",
        description: "Failed to load jobs",
        variant: "destructive",
      });
    } finally {
      setLoadingJobs(false);
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setUploadResult(null);

    try {
      const data = await file.arrayBuffer();
      const workbook = XLSX.read(data);
      const worksheet = workbook.Sheets[workbook.SheetNames[0]];
      const jsonData = XLSX.utils.sheet_to_json(worksheet);

      if (jsonData.length === 0) {
        throw new Error("No data found in the Excel file");
      }

      const result: UploadResult = { success: 0, failed: 0, errors: [] };

      for (const row of jsonData as any[]) {
        try {
          if (!row.title || !row.description || !row.company_name || !row.address_locality) {
            result.failed++;
            result.errors.push(`Row missing required fields: ${row.title || "Unknown"}`);
            continue;
          }

          const jobData = {
            title: String(row.title).trim(),
            description: String(row.description).trim(),
            employment_type: row.employment_type?.toUpperCase() || "FULL_TIME",
            company_name: String(row.company_name).trim(),
            company_website: row.company_website || null,
            address_locality: String(row.address_locality).trim(),
            address_region: row.address_region || null,
            address_country: row.address_country || "US",
            is_remote: row.is_remote === true || row.is_remote === "true" || row.is_remote === "yes",
            salary_min: row.salary_min ? Number(row.salary_min) : null,
            salary_max: row.salary_max ? Number(row.salary_max) : null,
            salary_currency: row.salary_currency || "USD",
            salary_unit: row.salary_unit?.toUpperCase() || "YEAR",
            valid_through: row.valid_through || null,
            created_by: user?.id,
          };

          const { error } = await supabase.from("jobs").insert(jobData);

          if (error) {
            result.failed++;
            result.errors.push(`Failed to insert "${row.title}": ${error.message}`);
          } else {
            result.success++;
          }
        } catch (err: any) {
          result.failed++;
          result.errors.push(`Error processing row: ${err.message}`);
        }
      }

      setUploadResult(result);

      if (result.success > 0) {
        toast({
          title: "Upload Complete",
          description: `${result.success} jobs created successfully`,
        });
        fetchJobs();
      }
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const downloadTemplate = () => {
    const template = [
      {
        title: "Senior Product Designer",
        description: "Looking for an experienced designer...",
        employment_type: "FULL_TIME",
        company_name: (profile as any)?.company_name || "Your Company",
        company_website: "https://example.com",
        address_locality: "New Delhi",
        address_region: "DL",
        address_country: "IN",
        is_remote: "true",
        salary_min: 1500000,
        salary_max: 2500000,
        salary_currency: "INR",
        salary_unit: "YEAR",
        valid_through: "2026-12-31",
      },
    ];

    const ws = XLSX.utils.json_to_sheet(template);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Jobs");
    XLSX.writeFile(wb, "jobsite_template.xlsx");
  };

  const deleteJob = async (jobId: string) => {
    try {
      const { error } = await supabase.from("jobs").delete().eq("id", jobId);
      if (error) throw error;
      setJobs(jobs.filter((j) => j.id !== jobId));
      toast({ title: "Job deleted successfully" });
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  const handleSignOut = async () => {
    await signOut();
    navigate("/");
  };

  if (authLoading) {
    return (
      <div className="h-screen w-full flex items-center justify-center bg-[#020617]">
        <div className="flex flex-col items-center gap-6 animate-pulse">
          <div className="w-16 h-16 rounded-full border-4 border-[#39FF14]/20 border-t-[#39FF14] animate-spin" />
          <div className="flex flex-col items-center">
            <h2 className="text-white font-black text-xl uppercase tracking-tighter">Jobsite Suite</h2>
            <p className="text-slate-500 font-black uppercase tracking-widest text-[9px] mt-1">Authenticating Identity...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!isRecruiter) {
    return (
      <div className="h-screen w-full flex items-center justify-center bg-[#020617] p-8 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-red-500/10 blur-[100px] rounded-full" />
        <Card className="max-w-md w-full p-12 text-center bg-white/5 border-white/5 shadow-2xl space-y-10 rounded-[40px] backdrop-blur-3xl relative z-10">
            <div className="w-24 h-24 bg-red-400/10 rounded-[32px] flex items-center justify-center mx-auto border border-red-400/20 group hover:rotate-12 transition-all duration-500">
                <Shield className="h-12 w-12 text-red-400" />
            </div>
            <div className="space-y-4">
                <h1 className="text-4xl font-black tracking-tight text-white leading-tight">Access Restricted</h1>
                <p className="text-slate-400 font-medium px-4">Your current permissions do not allow entry to the Recruiter Space. Switch roles to continue.</p>
            </div>
            <div className="flex flex-col gap-4 pt-4">
                <Button className="h-14 bg-white text-black hover:bg-slate-100 font-black rounded-2xl shadow-xl transition-all active:scale-[0.98]" onClick={() => navigate('/auth?mode=signup&role=recruiter')}>
                    Initialize Recruiter Account
                    <ChevronRight className="ml-2 h-5 w-5" />
                </Button>
                <Button variant="ghost" className="h-14 text-white hover:bg-white/5 font-bold rounded-2xl" onClick={() => navigate('/')}>
                    System Exit
                </Button>
            </div>
        </Card>
      </div>
    );
  }

  return (
    <SidebarProvider>
      <div className="flex h-screen w-full bg-[#020617] text-slate-100 overflow-hidden relative font-sans selection:bg-[#39FF14]/30">
        <Helmet>
          <title>Recruiter Command | jobsite.buzz</title>
        </Helmet>

        {/* Immersive Background System */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
          <div className="absolute top-[-15%] right-[5%] w-[600px] h-[600px] bg-[#39FF14]/15 rounded-full blur-[140px] animate-pulse" />
          <div className="absolute bottom-[0%] left-[0%] w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px]" />
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none" />
        </div>

        <AppSidebar role="recruiter" />

        <SidebarInset className="bg-transparent border-none relative z-10 transition-all duration-500 flex flex-col">
          <div className="flex flex-col h-full">
            {/* High-End Global Header */}
            <header className="h-24 px-10 border-b border-white/5 bg-[#020617]/50 backdrop-blur-3xl flex items-center justify-between">
                <div className="flex items-center gap-6">
                    <SidebarTrigger className="text-slate-400 hover:text-white transition-colors bg-white/5 p-3 rounded-2xl border border-white/5 hover:border-white/10" />
                    <div className="flex flex-col">
                        <div className="flex items-center gap-2 mb-1">
                            <h1 className="text-xl font-black tracking-tighter text-white">Recruiter Suite</h1>
                            <Badge variant="outline" className="bg-[#39FF14]/10 text-[#39FF14] border-[#39FF14]/20 font-black text-[9px] h-5 rounded-md px-1.5 flex items-center gap-1">
                                <Zap className="w-2.5 h-2.5 fill-[#39FF14]" />
                                AI POWERED
                            </Badge>
                        </div>
                        <div className="flex items-center gap-3 text-slate-500">
                            <div className="flex items-center gap-1.5">
                                <Clock className="w-3 h-3" />
                                <span className="text-[10px] font-black uppercase tracking-widest">Active Session</span>
                            </div>
                            <span className="w-1 h-1 bg-white/10 rounded-full" />
                            <span className="text-[10px] font-black uppercase tracking-widest text-[#39FF14]">Live Feed Online</span>
                        </div>
                    </div>
                </div>

                <div className="flex items-center gap-6">
                    {/* Activity Notifications */}
                    <div className="flex items-center gap-2 bg-white/5 p-1.5 rounded-2xl border border-white/5">
                        <Button variant="ghost" size="icon" className="text-slate-400 hover:text-white hover:bg-white/10 rounded-xl relative h-10 w-10">
                            <Bell className="h-5 w-5" />
                            <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-emerald-500 rounded-full border-2 border-[#020617]" />
                        </Button>
                        <Button variant="ghost" size="icon" className="text-slate-400 hover:text-white hover:bg-white/10 rounded-xl h-10 w-10">
                            <Settings className="h-5 w-5" />
                        </Button>
                    </div>
                    
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="ghost" className="p-1 px-2.5 hover:bg-white/10 rounded-2xl gap-4 border border-transparent hover:border-white/5 transition-all h-14">
                                <div className="text-right hidden xl:block">
                                    <div className="text-xs font-black tracking-tighter text-white mb-0.5">{(profile as any)?.company_name || 'Personal'}</div>
                                    <div className="text-[10px] font-black uppercase tracking-widest text-slate-500">Managing Entity</div>
                                </div>
                                <Avatar className="h-10 w-10 border-2 border-emerald-500/20 shadow-lg shadow-emerald-500/5 ring-4 ring-[#020617]">
                                    <AvatarImage src={(profile as any)?.company_logo} />
                                    <AvatarFallback className="bg-gradient-to-br from-emerald-400 to-[#39FF14] text-white font-black uppercase text-sm">
                                        {(profile as any)?.company_name?.substring(0, 2) || (profile as any)?.full_name?.substring(0, 2) || 'AD'}
                                    </AvatarFallback>
                                </Avatar>
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-72 bg-[#020617]/95 backdrop-blur-3xl border-white/10 text-slate-200 mt-4 p-3 rounded-[28px] shadow-2xl">
                            <div className="px-4 py-4 mb-2 bg-white/5 rounded-2xl border border-white/5">
                                <div className="text-[10px] font-black uppercase tracking-[0.2em] text-[#39FF14] mb-1">Authenticated As</div>
                                <div className="font-bold text-sm truncate">{user?.email}</div>
                            </div>
                            
                            <DropdownMenuSeparator className="bg-white/5 mb-2" />
                            
                            <DropdownMenuItem className="rounded-xl py-3 px-4 focus:bg-[#39FF14]/20 focus:text-white transition-all gap-4 cursor-pointer mb-1" onClick={() => navigate('/recruiter-dashboard')}>
                                <div className="bg-emerald-500/10 p-2 rounded-lg">
                                    <LayoutDashboard className="h-4 w-4 text-emerald-400" />
                                </div>
                                <span className="font-bold text-sm">Terminal Overview</span>
                            </DropdownMenuItem>
                            
                            <DropdownMenuItem className="rounded-xl py-3 px-4 focus:bg-white/10 focus:text-white transition-all gap-4 cursor-pointer mb-1" onClick={() => navigate('/recruiter-dashboard/post')}>
                                <div className="bg-slate-500/10 p-2 rounded-lg">
                                    <Plus className="h-4 w-4 text-slate-400" />
                                </div>
                                <span className="font-bold text-sm">Deploy New Job</span>
                            </DropdownMenuItem>

                            <DropdownMenuItem className="rounded-xl py-3 px-4 focus:bg-white/10 focus:text-white transition-all gap-4 cursor-pointer mb-1" onClick={() => navigate('/recruiter-dashboard/profile')}>
                                <div className="bg-slate-500/10 p-2 rounded-lg">
                                    <User className="h-4 w-4 text-slate-400" />
                                </div>
                                <span className="font-bold text-sm">Identity Profile</span>
                            </DropdownMenuItem>

                            <DropdownMenuSeparator className="bg-white/5 my-2" />
                            
                            <DropdownMenuItem className="rounded-xl py-4 px-4 focus:bg-red-500/10 text-red-400 focus:text-red-300 transition-all gap-4 cursor-pointer" onClick={handleSignOut}>
                                <div className="bg-red-500/10 p-2 rounded-lg">
                                    <LogOut className="h-4 w-4" />
                                </div>
                                <span className="font-black text-sm uppercase tracking-widest">Terminate Session</span>
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>
            </header>

            <main className="flex-1 overflow-y-auto custom-scrollbar p-10 bg-[#020617]/20">
              <div className="max-w-[1600px] mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700">
                <Outlet context={{ 
                    jobs, 
                    loadingJobs, 
                    uploading, 
                    uploadResult, 
                    handleFileUpload, 
                    downloadTemplate, 
                    deleteJob 
                }} />
              </div>
            </main>
          </div>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
};

