import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import { User, Briefcase, FileText, CheckCircle2, ChevronRight, ChevronLeft, Sparkles, Download } from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

const steps = [
  { id: 1, title: 'Personal Details', icon: User },
  { id: 2, title: 'Experience', icon: Briefcase },
  { id: 3, title: 'Review & Build', icon: Sparkles },
];

const ResumeWizard = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    location: '',
    github: '',
    linkedin: '',
    about: '',
    experience: [{ title: '', company: '', duration: '', description: '' }],
    education: [{ school: '', degree: '', year: '' }],
    skills: '',
  });

  const nextStep = () => setCurrentStep((prev) => Math.min(prev + 1, 3));
  const prevStep = () => setCurrentStep((prev) => Math.max(prev - 1, 1));

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleExperienceChange = (index: number, field: string, value: string) => {
    const newExperience = [...formData.experience];
    newExperience[index] = { ...newExperience[index], [field]: value };
    setFormData((prev) => ({ ...prev, experience: newExperience }));
  };

  const addExperience = () => {
    setFormData((prev) => ({
      ...prev,
      experience: [...prev.experience, { title: '', company: '', duration: '', description: '' }]
    }));
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Stepper */}
      <div className="flex justify-between items-center px-4">
        {steps.map((step, idx) => (
          <div key={step.id} className="flex items-center flex-1 last:flex-none">
            <div className="flex flex-col items-center gap-2">
              <div
                className={cn(
                  "w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300",
                  currentStep >= step.id 
                    ? "bg-primary text-slate-950 shadow-lg shadow-primary/20 font-bold" 
                    : "bg-white/10 text-slate-500"
                )}
              >
                {currentStep > step.id ? <CheckCircle2 className="w-5 h-5" /> : <step.icon className="w-5 h-5" />}
              </div>
              <span className={cn(
                "text-xs font-bold uppercase tracking-wider",
                currentStep >= step.id ? "text-white" : "text-slate-500"
              )}>
                {step.title}
              </span>
            </div>
            {idx < steps.length - 1 && (
              <div className={cn(
                "h-[2px] flex-1 mx-4 transition-all duration-500",
                currentStep > step.id ? "bg-primary" : "bg-white/10"
              )} />
            )}
          </div>
        ))}
      </div>

      {/* Main Content */}
      <Card className="border-white/5 bg-slate-900/50 backdrop-blur-xl shadow-2xl overflow-hidden rounded-[32px]">
        <CardHeader className="p-8 pb-4">
          <CardTitle className="text-2xl font-black flex items-center gap-2">
            {currentStep === 1 && "Start with the Basics"}
            {currentStep === 2 && "Showcase Your Career"}
            {currentStep === 3 && "Generate Your AI-Powered Resume"}
          </CardTitle>
          <CardDescription className="text-slate-400 font-medium">
            {currentStep === 1 && "Your contact information is how recruiters find you."}
            {currentStep === 2 && "Let AI help you write impactful bullet points for your roles."}
            {currentStep === 3 && "Final review of your profile before we generate the documents."}
          </CardDescription>
        </CardHeader>

        <CardContent className="p-8 pt-0">
          <div className="space-y-6 pt-6">
            {currentStep === 1 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in slide-in-from-right-4 transition-all duration-300">
                <div className="space-y-2">
                  <Label htmlFor="fullName" className="text-slate-300 font-bold ml-1">Full Name</Label>
                  <Input 
                    id="fullName" 
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    placeholder="John Doe" 
                    className="bg-white/5 border-white/10 h-12 rounded-xl focus:border-primary/50 transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-slate-300 font-bold ml-1">Email Address</Label>
                  <Input 
                    id="email" 
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="john@example.com" 
                    className="bg-white/5 border-white/10 h-12 rounded-xl"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-slate-300 font-bold ml-1">Phone Number</Label>
                  <Input 
                    id="phone" 
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="+91 9876543210" 
                    className="bg-white/5 border-white/10 h-12 rounded-xl"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="location" className="text-slate-300 font-bold ml-1">Location</Label>
                  <Input 
                    id="location" 
                    name="location"
                    value={formData.location}
                    onChange={handleInputChange}
                    placeholder="Bangalore, India" 
                    className="bg-white/5 border-white/10 h-12 rounded-xl"
                  />
                </div>
                <div className="md:col-span-2 space-y-2">
                  <Label htmlFor="about" className="text-slate-300 font-bold ml-1">Professional Summary</Label>
                  <Textarea 
                    id="about" 
                    name="about"
                    value={formData.about}
                    onChange={handleInputChange}
                    placeholder="Briefly describe your professional background and goals..." 
                    className="bg-white/5 border-white/10 min-h-[120px] rounded-xl"
                  />
                </div>
              </div>
            )}

            {currentStep === 2 && (
              <div className="space-y-8 animate-in slide-in-from-right-4 duration-300">
                {formData.experience.map((exp, idx) => (
                  <div key={idx} className="p-6 rounded-2xl bg-white/5 border border-white/10 relative group">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label className="text-slate-400 font-bold text-xs uppercase ml-1">Job Title</Label>
                        <Input 
                          value={exp.title}
                          onChange={(e) => handleExperienceChange(idx, 'title', e.target.value)}
                          placeholder="Senior Software Engineer" 
                          className="bg-slate-900 border-white/10 h-12 rounded-xl"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-slate-400 font-bold text-xs uppercase ml-1">Company</Label>
                        <Input 
                          value={exp.company}
                          onChange={(e) => handleExperienceChange(idx, 'company', e.target.value)}
                          placeholder="Google" 
                          className="bg-slate-900 border-white/10 h-12 rounded-xl"
                        />
                      </div>
                      <div className="md:col-span-2 space-y-2">
                        <Label className="text-slate-400 font-bold text-xs uppercase ml-1">Description (Let AI rewrite this in step 3)</Label>
                        <Textarea 
                          value={exp.description}
                          onChange={(e) => handleExperienceChange(idx, 'description', e.target.value)}
                          placeholder="What did you achieve there?" 
                          className="bg-slate-900 border-white/10 min-h-[100px] rounded-xl"
                        />
                      </div>
                    </div>
                  </div>
                ))}
                <Button 
                  onClick={addExperience} 
                  variant="outline" 
                  className="w-full h-14 border-dashed border-white/20 hover:border-primary/50 hover:bg-primary/5 rounded-2xl gap-2 font-bold"
                >
                  <Plus className="w-5 h-5" /> Add Another Experience
                </Button>
              </div>
            )}

            {currentStep === 3 && (
              <div className="space-y-8 animate-in zoom-in-95 duration-300">
                <div className="p-8 border-2 border-primary/20 bg-primary/5 rounded-[32px] text-center space-y-4">
                  <div className="w-20 h-20 bg-primary rounded-3xl flex items-center justify-center mx-auto shadow-2xl shadow-primary/40 rotate-12">
                    <Sparkles className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-2xl font-black">AI is ready to optimize!</h3>
                  <p className="text-slate-400 font-medium max-w-md mx-auto">
                    We'll rewrite your descriptions to be ATS-optimized and select the best layout for your industry.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-6 rounded-2xl bg-white/5 border border-white/10 overflow-hidden relative">
                    <div className="absolute top-0 right-0 p-3 bg-primary/20 text-primary text-[10px] font-black uppercase tracking-tighter rounded-bl-xl">Recommended</div>
                    <div className="w-full aspect-[3/4] bg-slate-800 rounded-lg mb-4 opacity-50 flex items-center justify-center">
                      <FileText className="w-12 h-12" />
                    </div>
                    <h4 className="font-bold text-lg">International Standard</h4>
                    <p className="text-xs text-slate-500 font-medium">Best for MNCs and Tech startups.</p>
                  </div>
                  <div className="p-6 rounded-2xl bg-white/5 border border-white/10 opacity-60">
                    <div className="w-full aspect-[3/4] bg-slate-800 rounded-lg mb-4 opacity-50 flex items-center justify-center">
                      <FileText className="w-12 h-12" />
                    </div>
                    <h4 className="font-bold text-lg">Modern Creative</h4>
                    <p className="text-xs text-slate-500 font-medium">Best for Design and Marketing.</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </CardContent>

        <CardFooter className="p-8 border-t border-white/5 flex justify-between bg-white/[0.02]">
          <Button 
            onClick={prevStep} 
            disabled={currentStep === 1}
            variant="ghost" 
            className="h-12 px-8 rounded-xl font-bold gap-2 text-slate-400 hover:text-white"
          >
            <ChevronLeft className="w-4 h-4" /> Back
          </Button>
          
          {currentStep < 3 ? (
            <Button 
              onClick={nextStep} 
              className="h-12 px-8 rounded-xl bg-primary hover:bg-primary/90 text-slate-950 font-bold gap-2 shadow-lg shadow-primary/20"
            >
              Continue <ChevronRight className="w-4 h-4" />
            </Button>
          ) : (
            <Button 
              onClick={() => {
                toast.success("Resume Generation Started!", { description: "Our AI is crafting your masterpiece. Check your dashboard in 2 minutes." });
              }}
              className="h-12 px-8 rounded-xl bg-gradient-to-r from-primary to-blue-600 hover:from-primary/90 hover:to-blue-600/90 text-white font-black gap-2 shadow-2xl"
            >
              <Download className="w-4 h-4" /> Generate & Download
            </Button>
          )}
        </CardFooter>
      </Card>

      {/* Trust Badges */}
      <div className="flex justify-center gap-8 opacity-40 grayscale group-hover:grayscale-0 transition-all duration-700">
         <img src="https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg" className="h-5" alt="Google" />
         <img src="https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg" className="h-5" alt="Microsoft" />
         <img src="https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg" className="h-5" alt="IBM" />
      </div>
    </div>
  );
};

const Plus = ({ className }: { className?: string }) => (
  <svg className={className} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
);

export default ResumeWizard;
