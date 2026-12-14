import { useNavigate, Link, useSearchParams } from "react-router-dom";
import {
    LogOut,
    Briefcase,
    Sparkles,
    Home,
    Filter,
    Clock,
    MapPin,
    GraduationCap
} from "lucide-react";
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarHeader,
    SidebarSeparator,
} from "@/components/Sidebar";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";

interface AppSidebarProps {
    role: 'candidate' | 'recruiter';
}

const AppSidebar = ({ role }: AppSidebarProps) => {
    const navigate = useNavigate();
    const [searchParams, setSearchParams] = useSearchParams();
    const { signOut } = useAuth();

    const dashboardTitle = role === 'candidate' ? 'Jobsite Seek' : 'Jobsite Hire';

    const setFilter = (key: string, value: string) => {
        const params = new URLSearchParams(searchParams);
        if (value === "Any") {
            params.delete(key);
        } else {
            params.set(key, value);
        }
        setSearchParams(params);
    };

    const currentExperience = searchParams.get('experience') || "Any";
    const currentLocation = searchParams.get('location') || "Any";
    const currentQualification = searchParams.get('qualification') || "Any";

    const experiences = ["Any", "Entry Level", "Mid Level", "Senior", "Director"];
    const locations = ["Any", "Remote", "On-site", "Hybrid"];
    const qualifications = ["Any", "High School", "Bachelor's", "Master's", "PhD"];

    const activeBgClass = role === 'candidate' ? 'bg-primary/20 text-primary font-bold' : 'bg-[#39FF14]/20 text-[#39FF14] font-bold';

    return (
        <Sidebar collapsible="icon" className="border-r border-white/5 bg-[#020617]/50 backdrop-blur-xl">
            <SidebarHeader className="p-4">
                <Link to="/" className="flex items-center gap-3 px-2 py-4 cursor-pointer hover:opacity-80 transition-opacity">
                    <div className={`w-10 h-10 rounded-xl ${role === 'candidate' ? 'bg-primary' : 'bg-[#39FF14]'} flex items-center justify-center shadow-lg shadow-primary/20`}>
                        <Briefcase className="h-5 w-5 text-white" />
                    </div>
                    <span className="text-xl font-black tracking-tighter group-data-[collapsible=icon]:hidden">{dashboardTitle}</span>
                </Link>
            </SidebarHeader>

            <SidebarContent className="px-3">
                <SidebarGroup>
                    <SidebarGroupLabel className="text-slate-500 font-black uppercase flex items-center gap-2 mb-2 group-data-[collapsible=icon]:hidden">
                        <Filter className="w-3 h-3" /> Filters
                    </SidebarGroupLabel>
                    
                    <div className="hidden group-data-[collapsible=icon]:flex justify-center py-2">
                        <Filter className="w-5 h-5 text-slate-500 mb-4" />
                    </div>

                    <SidebarGroupContent className="space-y-6 mt-2 group-data-[collapsible=icon]:hidden">
                        {/* Experience */}
                        <div className="space-y-3 px-2">
                            <h4 className="flex items-center gap-2 text-xs font-bold text-slate-300">
                                <Clock className="w-4 h-4 text-slate-400" />
                                Experience
                            </h4>
                            <div className="flex flex-col gap-1.5">
                                {experiences.map(exp => (
                                    <button 
                                        key={exp}
                                        onClick={() => setFilter('experience', exp)}
                                        className={`text-left text-sm px-3 py-2 rounded-lg transition-all ${
                                            currentExperience === exp 
                                            ? activeBgClass
                                            : 'text-slate-400 hover:bg-white/5 hover:text-white'
                                        }`}
                                    >
                                        {exp}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Location */}
                        <div className="space-y-3 px-2">
                            <h4 className="flex items-center gap-2 text-xs font-bold text-slate-300">
                                <MapPin className="w-4 h-4 text-slate-400" />
                                Location
                            </h4>
                            <div className="flex flex-col gap-1.5">
                                {locations.map(loc => (
                                    <button 
                                        key={loc}
                                        onClick={() => setFilter('location', loc)}
                                        className={`text-left text-sm px-3 py-2 rounded-lg transition-all ${
                                            currentLocation === loc 
                                            ? activeBgClass
                                            : 'text-slate-400 hover:bg-white/5 hover:text-white'
                                        }`}
                                    >
                                        {loc}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Qualification */}
                        <div className="space-y-3 px-2">
                            <h4 className="flex items-center gap-2 text-xs font-bold text-slate-300">
                                <GraduationCap className="w-4 h-4 text-slate-400" />
                                Qualification
                            </h4>
                            <div className="flex flex-col gap-1.5">
                                {qualifications.map(qual => (
                                    <button 
                                        key={qual}
                                        onClick={() => setFilter('qualification', qual)}
                                        className={`text-left text-sm px-3 py-2 rounded-lg transition-all ${
                                            currentQualification === qual 
                                            ? activeBgClass
                                            : 'text-slate-400 hover:bg-white/5 hover:text-white'
                                        }`}
                                    >
                                        {qual}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </SidebarGroupContent>
                </SidebarGroup>

                <SidebarSeparator className="my-6 border-white/5" />

                <SidebarGroup className="mt-auto">
                    <div className="p-4 rounded-2xl bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border border-white/5 space-y-3 group-data-[collapsible=icon]:hidden">
                        <div className="flex items-center gap-2">
                            <Sparkles className={`h-4 w-4 ${role === 'candidate' ? 'text-primary' : 'text-[#39FF14]'}`} />
                            <span className="text-sm font-black tracking-tight">{role === 'candidate' ? 'AI Insights' : 'AI Recruiter'}</span>
                        </div>
                        <p className="text-[10px] text-slate-400 font-medium leading-relaxed">
                            {role === 'candidate' 
                                ? "Unlock your full potential with personal career roadmaps and verified listings."
                                : "Automate candidate screening and interview scheduling with our AI calling agent."}
                        </p>
                        <Button 
                            size="sm" 
                            className={`w-full h-8 ${role === 'candidate' ? 'bg-primary hover:bg-primary/90' : 'bg-[#39FF14] hover:bg-[#00C298]'} text-slate-950 font-black text-[10px] rounded-lg border-none shadow-lg`}
                            onClick={() => navigate('/upgrade')}
                        >
                            Upgrade Now
                        </Button>
                    </div>
                </SidebarGroup>
            </SidebarContent>

            <SidebarFooter className="p-4">
                <div className="space-y-2">
                    <Button
                        onClick={() => navigate('/')}
                        variant="ghost"
                        className="w-full justify-start text-slate-400 hover:text-white hover:bg-white/5 gap-3 h-10 rounded-xl transition-all group-data-[collapsible=icon]:px-2"
                    >
                        <Home className="h-4 w-4" />
                        <span className="font-bold group-data-[collapsible=icon]:hidden text-sm">Main Site</span>
                    </Button>
                    <Button
                        onClick={signOut}
                        variant="ghost"
                        className="w-full justify-start text-red-400 hover:text-red-300 hover:bg-red-400/10 gap-3 h-10 rounded-xl transition-all group-data-[collapsible=icon]:px-2"
                    >
                        <LogOut className="h-4 w-4" />
                        <span className="font-bold group-data-[collapsible=icon]:hidden text-sm">Logout</span>
                    </Button>
                </div>
            </SidebarFooter>
        </Sidebar>
    );
};

export default AppSidebar;
