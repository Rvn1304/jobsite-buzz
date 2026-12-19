import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuLabel
} from "@/components/ui/dropdown-menu";
import { 
  Menu, 
  X, 
  Briefcase, 
  User, 
  LogOut, 
  LayoutDashboard, 
  Home, 
  Search, 
  ChevronDown,
  Sparkles,
  Zap,
  Globe,
  Shield,
  Command,
  ArrowLeftRight,
  Info
} from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Switch } from "@/components/ui/switch";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { user, profile, loading, isRecruiter, isAdmin, signOut, switchRole } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLogoClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (location.pathname === "/") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      navigate("/");
    }
  };

  const publicLinks = [
    { name: "Live Jobs", href: "/candidate/jobs", icon: Globe },
    { name: "AI Scanner", href: "/ats-analyzer", icon: Sparkles },
    { name: "Recruiters", href: "/recruiter", icon: Zap },
    { name: "About Us", href: "/about", icon: Info },
  ];

  const dashboardPath = isRecruiter ? "/recruiter-dashboard" : "/candidate/dashboard";

  const handleNavClick = (href: string, closeMenu?: () => void) => {
    closeMenu?.();
    if (href.startsWith("#")) {
      const sectionId = href.substring(1);
      if (location.pathname === "/") {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
      } else {
        navigate("/");
        setTimeout(() => {
          document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
        }, 300);
      }
    } else {
      navigate(href);
    }
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${
      scrolled 
        ? "py-3 bg-[#030912]/80 backdrop-blur-2xl border-b border-cyan-400/15 shadow-[0_12px_40px_rgba(0,0,0,0.5)]" 
        : "py-5 bg-transparent"
    }`}>
      <div className="container mx-auto px-4 sm:px-8">
        <div className="flex items-center justify-between glass-panel rounded-2xl px-5 py-3">
          {/* Logo Section */}
          <Link to="/" onClick={handleLogoClick} className="flex items-center gap-3 group relative">
            <div className="absolute -inset-2 bg-cyan-400/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-400 via-sky-500 to-blue-600 flex items-center justify-center group-hover:rotate-12 transition-all shadow-[0_0_20px_rgba(34,211,238,0.35)]">
              <Command className="w-4 h-4 text-[#030912]" />
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-lg font-black tracking-tight uppercase"><span className="text-white">Jobsite</span><span className="text-cyan-400 italic text-neon-cyan">.buzz</span></span>
              <span className="text-[8px] font-bold tracking-[0.28em] text-cyan-300/60 uppercase mt-0.5">AI Career OS</span>
            </div>
          </Link>

          <div className="hidden lg:flex items-center gap-2">
            <button
                onClick={() => handleNavClick("/")}
                className={`relative px-4 py-2 text-[11px] font-bold uppercase tracking-[0.16em] transition-all ${
                    location.pathname === "/" 
                      ? "text-cyan-300" 
                      : "text-slate-300 hover:text-white"
                }`}
            >
                Home
                {location.pathname === "/" && (
                  <span className="absolute bottom-0 left-3 right-3 h-[2px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent shadow-[0_0_12px_rgba(34,211,238,0.9)]" />
                )}
            </button>
            {publicLinks.map((link) => (
                <button
                    key={link.name}
                    className={`relative flex items-center gap-2 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.16em] transition-all ${
                        location.pathname === link.href 
                          ? "text-cyan-300" 
                          : "text-slate-300 hover:text-white"
                    }`}
                    onClick={() => handleNavClick(link.href)}
                >
                    <link.icon className="w-3.5 h-3.5 text-cyan-400/80" />
                    {link.name}
                    {location.pathname === link.href && (
                      <span className="absolute bottom-0 left-3 right-3 h-[2px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent shadow-[0_0_12px_rgba(34,211,238,0.9)]" />
                    )}
                </button>
            ))}
          </div>

          {/* Desktop Action Area */}
          <div className="hidden lg:flex items-center gap-4">
            {!loading && (
              user ? (
                <div className="flex items-center gap-3">
                    <Button variant="ghost" size="icon" className="text-slate-400 hover:text-white hover:bg-white/10 rounded-xl h-10 w-10">
                        <Search className="h-4 w-4" />
                    </Button>
                    
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="p-1 px-3 hover:bg-white/10 rounded-2xl gap-3 border border-transparent hover:border-white/5 transition-all h-12">
                          <div className="text-right hidden xl:block">
                            <div className="text-[10px] font-black tracking-tighter text-white uppercase">{profile?.full_name?.split(' ')[0] || user.email?.split('@')[0]}</div>
                            <div className="text-[8px] font-black uppercase tracking-widest text-slate-500 italic">Verified User</div>
                          </div>
                          <Avatar className="h-9 w-9 border-2 border-primary/20 shadow-lg ring-2 ring-[#020617]">
                            <AvatarImage src={user.user_metadata?.avatar_url} />
                            <AvatarFallback className="bg-gradient-to-br from-blue-400 to-primary text-white font-black uppercase text-[10px]">
                              {user.email?.substring(0, 2)}
                            </AvatarFallback>
                          </Avatar>
                          <ChevronDown className="w-4 h-4 text-slate-500" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="w-64 bg-[#020617]/95 backdrop-blur-3xl border-white/10 text-slate-200 mt-4 p-3 rounded-[28px] shadow-2xl">
                        <DropdownMenuLabel className="px-4 py-3 mb-2">
                            <div className="text-[9px] font-black uppercase tracking-[0.2em] text-primary mb-1">Account Profile</div>
                            <div className="font-bold text-xs truncate max-w-[200px] text-slate-400">{user.email}</div>
                        </DropdownMenuLabel>
                        <DropdownMenuSeparator className="bg-white/5 mb-2" />
                        {isAdmin && (
                          <DropdownMenuItem onClick={() => navigate('/admin')} className="rounded-xl py-3 px-4 focus:bg-purple-500/20 transition-all gap-4 cursor-pointer mb-1">
                            <Shield className="w-4 h-4 text-purple-400" />
                            <span className="font-bold text-sm text-purple-400">Admin Panel</span>
                          </DropdownMenuItem>
                        )}
                        {isRecruiter ? (
                          <>
                            <DropdownMenuItem onClick={() => navigate('/recruiter-dashboard')} className="rounded-xl py-3 px-4 focus:bg-primary/20 transition-all gap-4 cursor-pointer mb-1">
                              <LayoutDashboard className="w-4 h-4 text-[#39FF14]" />
                              <span className="font-bold text-sm">Recruiter Dashboard</span>
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => navigate('/recruiter-dashboard/post')} className="rounded-xl py-3 px-4 focus:bg-primary/20 transition-all gap-4 cursor-pointer mb-1">
                              <Briefcase className="w-4 h-4 text-[#39FF14]" />
                              <span className="font-bold text-sm">Post Jobs</span>
                            </DropdownMenuItem>
                          </>
                        ) : (
                          <DropdownMenuItem onClick={() => navigate('/candidate/dashboard')} className="rounded-xl py-3 px-4 focus:bg-primary/20 transition-all gap-4 cursor-pointer mb-1">
                            <LayoutDashboard className="w-4 h-4 text-primary" />
                            <span className="font-bold text-sm">User Dashboard</span>
                          </DropdownMenuItem>
                        )}
                        <DropdownMenuItem onClick={() => navigate("/")} className="rounded-xl py-3 px-4 focus:bg-white/10 transition-all gap-4 cursor-pointer mb-1">
                          <Home className="w-4 h-4 text-slate-400" />
                          <span className="font-bold text-sm">Return to Home</span>
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => navigate("/upgrade")} className="rounded-xl py-3 px-4 focus:bg-white/10 transition-all gap-4 cursor-pointer mb-1">
                          <Shield className="w-4 h-4 text-primary" />
                          <span className="font-bold text-sm">Membership</span>
                        </DropdownMenuItem>
                        
                        <div className="flex items-center justify-between px-4 py-3 rounded-xl bg-white/5 mb-2 border border-white/5 hover:bg-white/10 transition-all">
                            <span className={`text-xs font-bold transition-colors ${!isRecruiter ? 'text-primary' : 'text-slate-500'}`}>Candidate</span>
                            <Switch 
                                checked={isRecruiter}
                                onCheckedChange={async (checked) => {
                                    const newRole = checked ? 'recruiter' : 'user';
                                    if (switchRole) {
                                        await switchRole(newRole);
                                        navigate(newRole === 'recruiter' ? '/recruiter-dashboard' : '/candidate/dashboard');
                                    }
                                }}
                                className="data-[state=checked]:bg-[#39FF14] data-[state=unchecked]:bg-primary"
                            />
                            <span className={`text-xs font-bold transition-colors ${isRecruiter ? 'text-[#39FF14]' : 'text-slate-500'}`}>Recruiter</span>
                        </div>
                        
                        <DropdownMenuSeparator className="bg-white/5 my-2" />
                        <DropdownMenuItem onClick={signOut} className="rounded-xl py-3 px-4 focus:bg-red-500/10 text-red-400 transition-all gap-4 cursor-pointer">
                          <LogOut className="w-4 h-4" />
                          <span className="font-black text-[10px] uppercase tracking-widest">Logout</span>
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                </div>
              ) : (
                <div className="flex items-center gap-3">
                  <Link to="/login">
                    <Button variant="ghost" className="text-slate-200 hover:text-cyan-300 hover:bg-cyan-400/10 font-bold text-[11px] uppercase tracking-[0.14em] px-5 h-10 rounded-xl border border-cyan-400/20">
                      Sign In
                    </Button>
                  </Link>
                  <Link to="/auth?mode=signup">
                    <Button className="glass-btn-cyan text-cyan-200 font-bold text-[11px] uppercase tracking-[0.14em] px-6 h-10 rounded-xl transition-all duration-300">
                      Get Started
                    </Button>
                  </Link>
                </div>
              )
            )}
          </div>

          <button className="lg:hidden p-3 bg-white/5 rounded-2xl border border-white/10 text-white" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
            <div className="lg:hidden fixed inset-x-0 top-20 bg-[#020617]/95 backdrop-blur-3xl border-b border-white/10 p-8 flex flex-col gap-6 animate-in slide-in-from-top-10 duration-500 z-[90]">
                <div className="grid grid-cols-2 gap-3">
                    <button 
                        onClick={() => handleNavClick("/")}
                        className="flex flex-col items-center justify-center p-6 bg-white/5 rounded-[24px] border border-white/5 gap-3"
                    >
                        <Home className="w-6 h-6 text-[#39FF14]" />
                        <span className="text-[10px] font-black uppercase tracking-widest text-white">Home</span>
                    </button>
                    {publicLinks.map((link) => (
                        <button 
                            key={link.name}
                            onClick={() => handleNavClick(link.href)}
                            className="flex flex-col items-center justify-center p-6 bg-white/5 rounded-[24px] border border-white/5 gap-3"
                        >
                            <link.icon className="w-6 h-6 text-slate-400" />
                            <span className="text-[10px] font-black uppercase tracking-widest text-white">{link.name.split(' ')[0]}</span>
                        </button>
                    ))}
                </div>

                <div className="h-[1px] bg-white/5 w-full my-2" />

                {!loading && (
                    user ? (
                        <div className="space-y-4">
                            <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5">
                                <div className="flex items-center gap-4">
                                    <Avatar className="h-12 w-12 border-2 border-[#39FF14]/20">
                                        <AvatarImage src={user.user_metadata?.avatar_url} />
                                        <AvatarFallback className="bg-[#39FF14] text-black font-black uppercase tracking-widest">
                                            {user.email?.substring(0, 2)}
                                        </AvatarFallback>
                                    </Avatar>
                                    <div>
                                        <div className="font-black text-sm text-white">{user.email?.split('@')[0]}</div>
                                        <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Active Account</div>
                                    </div>
                                </div>
                                <Button variant="ghost" size="icon" className="text-red-400" onClick={signOut}>
                                    <LogOut className="w-5 h-5" />
                                </Button>
                            </div>
                            {isAdmin && (
                                <Button className="w-full h-14 bg-purple-500 hover:bg-purple-600 text-white font-black uppercase tracking-widest rounded-2xl shadow-xl" onClick={() => handleNavClick('/admin')}>
                                    Admin Panel
                                </Button>
                            )}
                            {isRecruiter ? (
                              <>
                                <Button className="w-full h-14 bg-[#39FF14] hover:bg-[#00C298] text-[#020617] font-black uppercase tracking-widest rounded-2xl shadow-xl" onClick={() => handleNavClick('/recruiter-dashboard')}>
                                    Recruiter Dashboard
                                </Button>
                                <Button className="w-full h-14 bg-white/10 hover:bg-white/20 text-[#39FF14] border border-[#39FF14]/30 font-black uppercase tracking-widest rounded-2xl shadow-xl" onClick={() => handleNavClick('/recruiter-dashboard/post')}>
                                    Post a Job
                                </Button>
                              </>
                            ) : (
                              <Button className="w-full h-14 bg-[#39FF14] text-black font-black uppercase tracking-widest rounded-2xl shadow-xl hover:bg-[#39FF14]/90" onClick={() => handleNavClick('/candidate/dashboard')}>
                                  Go to Dashboard
                              </Button>
                            )}

                            <div className="flex items-center justify-between gap-2 p-4 mt-2 bg-white/5 rounded-2xl border border-white/5">
                                <span className={`text-sm font-bold transition-colors ${!isRecruiter ? 'text-[#39FF14]' : 'text-slate-500'}`}>Candidate</span>
                                <Switch 
                                    checked={isRecruiter}
                                    onCheckedChange={async (checked) => {
                                        const newRole = checked ? 'recruiter' : 'user';
                                        if (switchRole) {
                                            await switchRole(newRole);
                                            handleNavClick(newRole === 'recruiter' ? '/recruiter-dashboard' : '/candidate/dashboard');
                                        }
                                    }}
                                    className="data-[state=checked]:bg-[#39FF14] data-[state=unchecked]:bg-[#39FF14] scale-110"
                                />
                                <span className={`text-sm font-bold transition-colors ${isRecruiter ? 'text-[#39FF14]' : 'text-slate-500'}`}>Recruiter</span>
                            </div>
                        </div>
                    ) : (
                        <div className="flex flex-col gap-3">
                            <Link to="/auth?mode=signup" onClick={() => setIsOpen(false)}>
                                <Button className="w-full h-14 bg-white text-black font-black uppercase tracking-widest rounded-2xl">
                                    Get Started
                                </Button>
                            </Link>
                        </div>
                    )
                )}
            </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
