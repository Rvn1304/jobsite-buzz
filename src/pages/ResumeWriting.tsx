import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Background3D from "@/components/Background3D";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import { 
    FileText, 
    Sparkles, 
    Download, 
    Check, 
    ArrowRight, 
    User, 
    Mail, 
    Phone, 
    Briefcase,
    ChevronLeft,
    Shield,
    Target,
    TrendingUp,
    Zap
} from "lucide-react";
import { toast } from "sonner";

export function ResumeWriting() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "John Doe",
    email: "john@example.com",
    phone: "+1 (555) 123-4567",
    title: "Senior Frontend Developer",
    experience: "",
    skills: "",
    education: "",
    summary: ""
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const nextStep = () => {
    if (step < 3) setStep(step + 1);
    else {
        toast.success("Intelligence Synthesis Initialized", {
            description: "Your ATS-optimized resume is being architected."
        });
    }
  };

  const prevStep = () => setStep(step - 1);

  const progress = (step / 3) * 100;

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 flex flex-col relative overflow-hidden selection:bg-purple-100">
      <Navbar />
      
      {/* Subtle Background Elements */}
      <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-b from-purple-50/50 to-transparent -z-10" />
      <div className="absolute top-[10%] right-[5%] w-[400px] h-[400px] bg-purple-200/20 rounded-full blur-[100px] -z-10" />
      <div className="absolute bottom-[10%] left-[5%] w-[300px] h-[300px] bg-blue-100/30 rounded-full blur-[80px] -z-10" />

      <div className="pt-32 pb-20 px-6 relative z-10 flex-1">
        <div className="container mx-auto max-w-6xl">
          {/* Top Badge */}
          <div className="flex justify-center mb-8">
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-6 py-2 bg-purple-100/80 backdrop-blur-sm border border-purple-200 rounded-full text-purple-600 shadow-sm"
            >
              <Sparkles className="size-4 animate-pulse fill-purple-500" />
              <span className="text-xs font-bold tracking-tight">AI-Powered Resume Writing</span>
            </motion.div>
          </div>

          {/* Heading Section */}
          <div className="text-center mb-16">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-5xl md:text-7xl font-black text-slate-900 tracking-tight mb-6"
            >
              Create Your <span className="bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">Perfect Resume</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-xl text-slate-500 font-medium max-w-2xl mx-auto"
            >
              Let AI craft an ATS-optimized resume that gets you noticed
            </motion.p>
          </div>

          {/* Progress Header */}
          <div className="max-w-5xl mx-auto mb-12">
            <div className="flex justify-between items-end mb-4 px-2">
              <div className="flex flex-col gap-1">
                <span className="text-sm font-black text-slate-900 uppercase tracking-tight">Step {step} of 3</span>
                <div className="h-1 w-24 bg-slate-900 rounded-full" />
              </div>
              <span className="text-sm font-bold text-slate-400 capitalize">{Math.round(progress)}% Complete</span>
            </div>
            <div className="h-1.5 w-full bg-slate-200 rounded-full overflow-hidden">
                <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    className="h-full bg-slate-900 transition-all duration-500"
                />
            </div>
          </div>

          {/* Main Content Grid */}
          <div className="grid lg:grid-cols-2 gap-10 max-w-5xl mx-auto">
            {/* Form Side */}
            <motion.div 
               initial={{ opacity: 0, x: -20 }}
               animate={{ opacity: 1, x: 0 }}
               className="bg-white rounded-[32px] border border-slate-100 shadow-xl shadow-slate-200/50 p-10 relative overflow-hidden"
            >
                <AnimatePresence mode="wait">
                  {step === 1 && (
                    <motion.div 
                        key="step1"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="space-y-8"
                    >
                        <div>
                            <h2 className="text-2xl font-black text-slate-900 tracking-tight mb-1">Personal Information</h2>
                            <p className="text-slate-400 font-medium text-sm">Tell us about yourself</p>
                        </div>

                        <div className="space-y-6">
                            <div className="space-y-2">
                                <Label className="text-[11px] font-black uppercase tracking-widest text-slate-600 ml-1">Full Name</Label>
                                <Input 
                                    name="name"
                                    value={formData.name}
                                    onChange={handleInputChange}
                                    placeholder="John Doe"
                                    className="h-14 bg-slate-50 border-0 focus-visible:ring-1 focus-visible:ring-purple-400 rounded-xl px-6 font-medium text-slate-700 placeholder:text-slate-300"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label className="text-[11px] font-black uppercase tracking-widest text-slate-600 ml-1">Email</Label>
                                <Input 
                                    name="email"
                                    value={formData.email}
                                    onChange={handleInputChange}
                                    placeholder="john@example.com"
                                    className="h-14 bg-slate-50 border-0 focus-visible:ring-1 focus-visible:ring-purple-400 rounded-xl px-6 font-medium text-slate-700 placeholder:text-slate-300"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label className="text-[11px] font-black uppercase tracking-widest text-slate-600 ml-1">Phone</Label>
                                <Input 
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleInputChange}
                                    placeholder="+1 (555) 123-4567"
                                    className="h-14 bg-slate-50 border-0 focus-visible:ring-1 focus-visible:ring-purple-400 rounded-xl px-6 font-medium text-slate-700 placeholder:text-slate-300"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label className="text-[11px] font-black uppercase tracking-widest text-slate-600 ml-1">Professional Title</Label>
                                <Input 
                                    name="title"
                                    value={formData.title}
                                    onChange={handleInputChange}
                                    placeholder="Senior Frontend Developer"
                                    className="h-14 bg-slate-50 border-0 focus-visible:ring-1 focus-visible:ring-purple-400 rounded-xl px-6 font-medium text-slate-700 placeholder:text-slate-300"
                                />
                            </div>
                        </div>

                        <div className="pt-4 flex justify-end">
                            <Button 
                                onClick={nextStep}
                                className="h-14 px-8 bg-gradient-to-r from-purple-600 to-pink-500 hover:opacity-90 transition-all rounded-xl font-black shadow-lg shadow-purple-200 group"
                            >
                                Next
                                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </Button>
                        </div>
                    </motion.div>
                  )}

                  {step === 2 && (
                    <motion.div 
                        key="step2"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="space-y-8"
                    >
                        <div>
                            <h2 className="text-2xl font-black text-slate-900 tracking-tight mb-1">Professional Experience</h2>
                            <p className="text-slate-400 font-medium text-sm">Tell us about your work history</p>
                        </div>
                        <div className="space-y-2">
                            <Label className="text-[11px] font-black uppercase tracking-widest text-slate-600 ml-1">Work History Summary</Label>
                            <Textarea 
                                name="experience"
                                value={formData.experience}
                                onChange={handleInputChange}
                                placeholder="Describe your previous roles, responsibilities, and achievements..."
                                className="min-h-[200px] bg-slate-50 border-0 focus-visible:ring-1 focus-visible:ring-purple-400 rounded-2xl p-6 font-medium text-slate-700 placeholder:text-slate-300 resize-none"
                            />
                        </div>
                        <div className="flex justify-between gap-4 pt-4">
                            <Button variant="ghost" onClick={prevStep} className="h-14 px-6 rounded-xl font-bold text-slate-400 hover:text-slate-900 transition-colors">
                                <ChevronLeft className="mr-2 w-4 h-4" /> Back
                            </Button>
                            <Button 
                                onClick={nextStep}
                                className="h-14 px-8 bg-gradient-to-r from-purple-600 to-pink-500 hover:opacity-90 transition-all rounded-xl font-black shadow-lg shadow-purple-200 group"
                            >
                                Next
                                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </Button>
                        </div>
                    </motion.div>
                  )}

                  {step === 3 && (
                    <motion.div 
                        key="step3"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="space-y-8"
                    >
                        <div className="text-center py-10">
                            <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
                                <Check className="w-10 h-10 text-emerald-500" />
                            </div>
                            <h2 className="text-3xl font-black text-slate-900 tracking-tighter mb-4 uppercase">Protocol Initialized</h2>
                            <p className="text-slate-400 font-medium leading-relaxed max-w-sm mx-auto">
                                All metadata is captured. Our AI engine is ready to synthesize your professional matrix.
                            </p>
                        </div>
                        
                        <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 text-center">
                            <div className="text-xs font-black text-slate-400 uppercase tracking-widest mb-2">Service Fee</div>
                            <div className="text-4xl font-black text-slate-900">$3</div>
                        </div>

                        <div className="flex flex-col gap-4 pt-4">
                            <Button 
                                onClick={nextStep}
                                className="h-16 w-full bg-slate-900 hover:bg-slate-800 transition-all rounded-2xl font-black text-lg shadow-xl"
                            >
                                Generate Resume Now
                            </Button>
                            <Button variant="ghost" onClick={prevStep} className="h-14 w-full rounded-xl font-bold text-slate-400 hover:text-slate-900 transition-colors">
                                Review Metadata
                            </Button>
                        </div>
                    </motion.div>
                  )}
                </AnimatePresence>
            </motion.div>

            {/* Preview Side */}
            <motion.div 
               initial={{ opacity: 0, x: 20 }}
               animate={{ opacity: 1, x: 0 }}
               className="bg-[#F1F5F9] rounded-[32px] border border-slate-200 p-8 flex flex-col"
            >
                <div className="flex items-center gap-3 mb-8">
                   <div className="w-10 h-10 rounded-xl bg-purple-600 flex items-center justify-center text-white">
                        <FileText className="w-5 h-5" />
                   </div>
                   <h3 className="text-lg font-black text-slate-800 uppercase tracking-tight">Resume Preview</h3>
                </div>

                <div className="flex-1 bg-white rounded-[24px] shadow-sm border border-slate-100 p-10 relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-500 to-pink-500 opacity-20" />
                    
                    <div className="mb-8">
                        <h4 className="text-3xl font-black text-slate-900 tracking-tighter mb-1 uppercase">{formData.name || "John Doe"}</h4>
                        <p className="text-purple-600 font-bold text-sm tracking-tight">{formData.title || "Your Professional Title"}</p>
                    </div>

                    <div className="h-[1px] w-full bg-slate-100 mb-8" />

                    <div className="space-y-6">
                        <div className="space-y-2">
                           <div className="h-2 w-24 bg-slate-100 rounded-full" />
                           <div className="h-2 w-full bg-slate-50 rounded-full" />
                           <div className="h-2 w-[80%] bg-slate-50 rounded-full" />
                        </div>
                        <div className="space-y-2">
                           <div className="h-2 w-32 bg-slate-100 rounded-full" />
                           <div className="h-2 w-full bg-slate-50 rounded-full" />
                           <div className="h-2 w-[90%] bg-slate-50 rounded-full" />
                        </div>
                    </div>

                    {/* Watermark */}
                    <div className="absolute bottom-6 right-6 opacity-5 flex items-center gap-2 grayscale pointer-events-none">
                        <Shield className="w-4 h-4" />
                        <span className="text-[10px] font-black uppercase tracking-[0.2em]">jobsite.buzz Safe</span>
                    </div>
                </div>

                <div className="mt-8 p-4 bg-white/50 backdrop-blur-sm rounded-2xl border border-white flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center">
                        <Shield className="w-5 h-5 text-blue-500" />
                    </div>
                    <p className="text-[11px] font-bold text-slate-500 leading-tight uppercase tracking-wide">
                        Real-time AI synchronization active. <br/> Changes are staged for synthesis.
                    </p>
                </div>
            </motion.div>
          </div>

          {/* Why Choose Our Service Section */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-32 max-w-5xl mx-auto"
          >
            <div className="text-center mb-16">
                <h2 className="text-4xl font-black text-slate-900 tracking-tighter uppercase mb-4">Why Choose Our Service?</h2>
                <div className="h-1.5 w-24 bg-purple-600 mx-auto rounded-full" />
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                    { title: "94% ATS Success", desc: "resumes pass screening with quantum alignment", icon: Target },
                    { title: "3x Call Volume", desc: "Average increase in technical interview calls", icon: TrendingUp },
                    { title: "24h Expert Sync", desc: "Expert reviews within one earth rotation cycle", icon: Zap },
                    { title: "Industry Matrix", desc: "V2.0 Industry-specific architecture templates", icon: Briefcase }
                ].map((item, index) => (
                    <div key={index} className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-purple-200/20 transition-all hover:scale-105 group">
                        <div className="w-12 h-12 bg-purple-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-purple-600 group-hover:text-white transition-colors">
                            <item.icon className="w-6 h-6" />
                        </div>
                        <h3 className="text-lg font-black text-slate-900 tracking-tight mb-2 uppercase">{item.title}</h3>
                        <p className="text-xs font-medium text-slate-400 leading-relaxed uppercase tracking-wider">{item.desc}</p>
                    </div>
                ))}
            </div>
          </motion.div>
        </div>
      </div>
      
      {/* Dynamic Grain Mesh */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.02] pointer-events-none" />
    </div>
  );
}


