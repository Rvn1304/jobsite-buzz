import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { 
    ChevronRight, 
    ChevronLeft, 
    MapPin, 
    Briefcase, 
    User, 
    DollarSign, 
    Zap,
    CheckCircle2
} from "lucide-react";
import { toast } from "sonner";

interface OnboardingWizardProps {
    onComplete: (data: any) => void;
    onClose: () => void;
}

const OnboardingWizard: React.FC<OnboardingWizardProps> = ({ onComplete, onClose }) => {
    const [step, setStep] = useState(1);
    const [loading, setLoading] = useState(false);
    
    // Form data state
    const [formData, setFormData] = useState({
        location: 'remote-india', // 'remote-india' | 'remote-global'
        jobTitle: '',
        experience: 2, // 0-10+
        salary: [500000], // Annual salary in INR
        categories: [] as string[]
    });

    const categories = [
        "Software Engineering",
        "Data Science",
        "Product Management",
        "Design & Creative",
        "Marketing & Sales",
        "Customer Support",
        "Finance & Accounting",
        "Operations"
    ];

    const nextStep = () => {
        if (step === 2 && !formData.jobTitle) {
            toast.error("Please enter a job title");
            return;
        }
        if (step === 5 && formData.categories.length === 0) {
            toast.error("Please select at least one category");
            return;
        }
        setStep(prev => prev + 1);
    };

    const prevStep = () => setStep(prev => prev - 1);

    const handleComplete = async () => {
        setLoading(true);
        // Simulate a brief analysis/matching period
        await new Promise(resolve => setTimeout(resolve, 1500));
        setLoading(false);
        onComplete(formData);
    };

    const toggleCategory = (cat: string) => {
        setFormData(prev => ({
            ...prev,
            categories: prev.categories.includes(cat) 
                ? prev.categories.filter(c => c !== cat) 
                : [...prev.categories, cat]
        }));
    };

    return (
        <div className="w-full max-w-2xl mx-auto p-4 flex items-center justify-center min-vh-70">
            <Card className="w-full border shadow-2xl bg-card/60 backdrop-blur-xl animate-in fade-in zoom-in duration-300">
                <CardHeader className="text-center pb-2">
                    <div className="flex justify-between items-center mb-6">
                        <div className="flex gap-1">
                            {[1, 2, 3, 4, 5].map((i) => (
                                <div 
                                    key={i} 
                                    className={`h-1.5 rounded-full transition-all duration-300 ${i <= step ? 'w-8 bg-primary shadow-[0_0_10px_rgba(var(--primary),0.5)]' : 'w-4 bg-muted'}`} 
                                />
                            ))}
                        </div>
                        <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest bg-muted px-2 py-1 rounded-full">
                            Step {step} of 5
                        </span>
                    </div>
                </CardHeader>

                <CardContent className="py-6 min-h-[350px] flex flex-col justify-center">
                    {step === 1 && (
                        <div className="space-y-8 animate-in slide-in-from-right-10 duration-500">
                            <div className="text-center space-y-4">
                                <MapPin className="w-12 h-12 text-primary mx-auto mb-4" />
                                <CardTitle className="text-3xl font-black tracking-tight text-slate-800 dark:text-slate-200">
                                    Where would you like to work from?
                                </CardTitle>
                                <CardDescription className="text-lg">
                                    We filter high-paying authentic remote jobs for your preference.
                                </CardDescription>
                            </div>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <button 
                                    onClick={() => setFormData({...formData, location: 'remote-india'})}
                                    className={`relative flex flex-col items-center p-8 rounded-2xl border-2 transition-all duration-300 group ${formData.location === 'remote-india' ? 'border-primary bg-primary/5 shadow-inner' : 'border-muted hover:border-primary/50 bg-background'}`}
                                >
                                    <div className={`w-14 h-14 rounded-full flex items-center justify-center mb-4 transition-colors ${formData.location === 'remote-india' ? 'bg-primary text-white' : 'bg-muted text-muted-foreground group-hover:bg-primary/20'}`}>
                                        🇮🇳
                                    </div>
                                    <span className="text-lg font-bold mb-1 uppercase tracking-wider">Remote in India</span>
                                    <span className="text-sm text-muted-foreground">Jobs paying in INR</span>
                                    {formData.location === 'remote-india' && (
                                        <CheckCircle2 className="absolute top-4 right-4 w-6 h-6 text-primary" />
                                    )}
                                </button>
                                
                                <button 
                                    onClick={() => setFormData({...formData, location: 'remote-global'})}
                                    className={`relative flex flex-col items-center p-8 rounded-2xl border-2 transition-all duration-300 group ${formData.location === 'remote-global' ? 'border-primary bg-primary/5 shadow-inner' : 'border-muted hover:border-primary/50 bg-background'}`}
                                >
                                    <div className={`w-14 h-14 rounded-full flex items-center justify-center mb-4 transition-colors ${formData.location === 'remote-global' ? 'bg-primary text-white' : 'bg-muted text-muted-foreground group-hover:bg-primary/20'}`}>
                                        🌎
                                    </div>
                                    <span className="text-lg font-bold mb-1 uppercase tracking-wider">Remote Global</span>
                                    <span className="text-sm text-muted-foreground">Jobs paying in USD/EUR</span>
                                    {formData.location === 'remote-global' && (
                                        <CheckCircle2 className="absolute top-4 right-4 w-6 h-6 text-primary" />
                                    )}
                                </button>
                            </div>
                        </div>
                    )}

                    {step === 2 && (
                        <div className="space-y-8 animate-in slide-in-from-right-10 duration-500">
                            <div className="text-center space-y-4">
                                <Briefcase className="w-12 h-12 text-primary mx-auto mb-4" />
                                <CardTitle className="text-3xl font-black tracking-tight text-slate-800 dark:text-slate-200">
                                    What is your target job title?
                                </CardTitle>
                                <CardDescription className="text-lg italic">
                                    Example: "Full Stack Engineer" or "UI/UX Designer"
                                </CardDescription>
                            </div>
                            
                            <div className="space-y-4 max-w-md mx-auto">
                                <div className="relative">
                                    <Input 
                                        placeholder="e.g. Senior Software Engineer" 
                                        className="h-16 text-xl px-4 rounded-xl border-2 focus:ring-primary focus:border-primary shadow-sm"
                                        value={formData.jobTitle}
                                        onChange={(e) => setFormData({...formData, jobTitle: e.target.value})}
                                        autoFocus
                                    />
                                    <Zap className="absolute right-4 top-1/2 -translate-y-1/2 w-6 h-6 text-yellow-500 animate-pulse" />
                                </div>
                            </div>
                        </div>
                    )}

                    {step === 3 && (
                        <div className="space-y-8 animate-in slide-in-from-right-10 duration-500">
                            <div className="text-center space-y-4">
                                <User className="w-12 h-12 text-primary mx-auto mb-4" />
                                <CardTitle className="text-3xl font-black tracking-tight text-slate-800 dark:text-slate-200">
                                    Experience Level
                                </CardTitle>
                                <CardDescription className="text-lg font-medium">
                                    Total years of experience in your field.
                                </CardDescription>
                            </div>
                            
                            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                                {[
                                    { label: "Entry", val: 0, desc: "0-2 yrs" },
                                    { label: "Junior", val: 3, desc: "2-5 yrs" },
                                    { label: "Senior", val: 6, desc: "5-10 yrs" },
                                    { label: "Expert", val: 10, desc: "10+ yrs" }
                                ].map((level) => (
                                    <button 
                                        key={level.label}
                                        onClick={() => setFormData({...formData, experience: level.val})}
                                        className={`flex flex-col items-center p-6 rounded-2xl border-2 transition-all duration-300 ${formData.experience === level.val ? 'border-primary bg-primary/5' : 'border-muted hover:border-primary/50'}`}
                                    >
                                        <span className="font-black text-xl mb-1">{level.label}</span>
                                        <span className="text-xs uppercase tracking-tighter text-muted-foreground">{level.desc}</span>
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {step === 4 && (
                        <div className="space-y-8 animate-in slide-in-from-right-10 duration-500">
                            <div className="text-center space-y-4">
                                <DollarSign className="w-12 h-12 text-primary mx-auto mb-4" />
                                <CardTitle className="text-3xl font-black tracking-tight text-slate-800 dark:text-slate-200">
                                    Minimum Salary Expectation
                                </CardTitle>
                                <CardDescription className="text-lg">
                                    Adjust to reflect your desired annual compensation.
                                </CardDescription>
                            </div>
                            
                            <div className="space-y-10 py-10 max-w-md mx-auto">
                                <div className="text-center">
                                    <span className="text-5xl font-black text-primary transition-all">
                                        {formData.location === 'remote-india' ? '₹' : '$'}
                                        {(formData.salary[0] / (formData.location === 'remote-india' ? 100000 : 1000)).toFixed(1)}
                                        {formData.location === 'remote-india' ? 'L' : 'k'}
                                    </span>
                                    <span className="text-muted-foreground block text-sm mt-3 uppercase tracking-widest font-bold">Annual Minimum</span>
                                </div>
                                
                                <Slider 
                                    defaultValue={[formData.salary[0]]} 
                                    max={formData.location === 'remote-india' ? 10000000 : 300000} 
                                    step={formData.location === 'remote-india' ? 100000 : 5000}
                                    onValueChange={(val) => setFormData({...formData, salary: val})}
                                    className="py-4 cursor-pointer"
                                />
                                
                                <div className="flex justify-between text-xs font-black text-muted-foreground uppercase tracking-widest">
                                    <span>{formData.location === 'remote-india' ? '₹1L' : '$10k'}</span>
                                    <span>{formData.location === 'remote-india' ? '₹1Cr+' : '$300k+'}</span>
                                </div>
                            </div>
                        </div>
                    )}

                    {step === 5 && (
                        <div className="space-y-8 animate-in slide-in-from-right-10 duration-500">
                            <div className="text-center space-y-4">
                                <Zap className="w-12 h-12 text-yellow-500 mx-auto mb-4" />
                                <CardTitle className="text-3xl font-black tracking-tight text-slate-800 dark:text-slate-200">
                                    Select Categories
                                </CardTitle>
                                <CardDescription className="text-lg">
                                    What domains are you most interested in?
                                </CardDescription>
                            </div>
                            
                            <div className="grid grid-cols-2 gap-3">
                                {categories.map((cat) => (
                                    <button 
                                        key={cat}
                                        onClick={() => toggleCategory(cat)}
                                        className={`flex items-center justify-center p-4 rounded-xl border-2 transition-all duration-300 text-sm font-bold shadow-sm ${formData.categories.includes(cat) ? 'border-primary bg-primary text-slate-950' : 'border-muted hover:border-primary/50'}`}
                                    >
                                        {formData.categories.includes(cat) && <CheckCircle2 className="w-4 h-4 mr-2" />}
                                        {cat}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}
                </CardContent>

                <CardFooter className="flex justify-between items-center p-8 bg-muted/30 rounded-b-2xl">
                    {step > 1 ? (
                        <Button 
                            variant="outline" 
                            onClick={prevStep}
                            className="h-14 px-8 text-lg font-bold group border-2"
                        >
                            <ChevronLeft className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" />
                            Back
                        </Button>
                    ) : (
                        <Button 
                            variant="ghost" 
                            onClick={onClose}
                            className="h-14 text-muted-foreground hover:text-foreground font-medium"
                        >
                            Cancel
                        </Button>
                    )}
                    
                    {step < 5 ? (
                        <Button 
                            onClick={nextStep}
                            className="h-14 px-8 text-lg font-black bg-primary text-slate-950 shadow-xl hover:shadow-primary/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
                        >
                            Continue
                            <ChevronRight className="w-5 h-5 ml-2" />
                        </Button>
                    ) : (
                        <Button 
                            onClick={handleComplete}
                            disabled={loading}
                            className="h-14 px-10 text-xl font-black bg-primary text-slate-950 shadow-xl hover:shadow-primary/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
                        >
                            {loading ? (
                                <>
                                    <Zap className="w-5 h-5 mr-2 animate-spin" />
                                    Finding Matches...
                                </>
                            ) : (
                                "Find My Verified Jobs"
                            )}
                        </Button>
                    )}
                </CardFooter>
            </Card>
        </div>
    );
};

export default OnboardingWizard;
