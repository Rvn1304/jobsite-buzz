import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Label } from "@/components/ui/label";
import { FileText, Search, CheckCircle2, AlertTriangle, Map, RotateCcw, Sparkles, TrendingUp, Loader2, Target, Zap } from "lucide-react";
import { toast } from "sonner";
import SkillGapRoadmap, { RoadmapResult } from "./SkillGapRoadmap";
import FileUpload from "./FileUpload";
import { useNavigate } from "react-router-dom";
import { atsList } from "@/data/atsList";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

interface AnalysisResult {
    overallScore: number;
    summary: string;
    categories: { name: string; score: number; feedback: string }[];
    strengths: string[];
    improvements: string[];
    missingKeywords: string[];
}

const getScoreColor = (score: number) => {
    if (score >= 80) return "text-green-600";
    if (score >= 60) return "text-yellow-600";
    return "text-red-600";
};

const getScoreLabel = (score: number) => {
    if (score >= 80) return "Strong";
    if (score >= 60) return "Average";
    return "Needs Work";
};

const getProgressColor = (score: number) => {
    if (score >= 80) return "bg-green-500";
    if (score >= 60) return "bg-yellow-500";
    return "bg-red-500";
};

export const ATSAnalyzer = () => {
    const navigate = useNavigate();
    const [isPremium, setIsPremium] = useState<boolean | null>(null);
    const { user } = useAuth();
    const [resumeText, setResumeText] = useState("");
    const [jobDescription, setJobDescription] = useState("");
    const [targetATS, setTargetATS] = useState("General");
    const [loading, setLoading] = useState(false);
    const [mode, setMode] = useState<"analysis" | "roadmap">("analysis");
    const [result, setResult] = useState<AnalysisResult | null>(null);
    const [roadmapResult, setRoadmapResult] = useState<RoadmapResult | null>(null);

    useEffect(() => {
        const checkPremiumStatus = async () => {
            if (!user) {
                setIsPremium(false);
                return;
            }
            const { data, error } = await supabase
                .from("profiles")
                .select("is_premium")
                .eq("id", user.id)
                .single();
            
            if (!error && data) {
                setIsPremium(data.is_premium);
            } else {
                setIsPremium(false);
            }
        };
        checkPremiumStatus();
    }, [user]);

    const handleUpgrade = () => {
        window.open("https://rzp.io/rzp/EaxaRkT", "_blank");
    };

    const handleAnalyze = async () => {
        if (!user) {
            toast.error("Login Required", { description: "Please login to analyze your resume." });
            navigate("/login");
            return;
        }

        if (!isPremium) {
            toast.error("Premium Access Required", { description: "Please upgrade to use the AI Scanner." });
            return;
        }

        if (resumeText.trim().length < 50) {
            toast.error("Please paste at least 50 characters of your resume.");
            return;
        }

        setLoading(true);
        setResult(null);
        setRoadmapResult(null);

        try {
            const { data, error } = await supabase.functions.invoke("analyze-cv", {
                body: { 
                    resumeText, 
                    jobDescription: jobDescription.trim() || undefined,
                    targetATS,
                    mode 
                },
            });

            if (error) throw error;
            if (data?.error) throw new Error(data.error);

            if (mode === "roadmap") {
                setRoadmapResult(data);
            } else {
                setResult(data);
            }
            toast.success(`${mode === "roadmap" ? "Roadmap" : "Analysis"} complete!`);
        } catch (err: any) {
            toast.error(err.message || "Failed to analyze resume.");
            // Fallback for demo
            if (mode === "roadmap") {
                setRoadmapResult({
                    currentLevel: "Intermediate",
                    matchPercentage: 68,
                    summary: "Mock result for demonstration.",
                    existingSkills: [],
                    skillGaps: [],
                    roadmap: [],
                    certifications: []
                });
            } else {
                setResult({
                    overallScore: 72,
                    summary: "Mock result for demonstration.",
                    categories: [],
                    strengths: [],
                    improvements: [],
                    missingKeywords: []
                });
            }
        } finally {
            setLoading(false);
        }
    };

    const handleReset = () => {
        setResult(null);
        setRoadmapResult(null);
        setResumeText("");
        setJobDescription("");
    };

    return (
        <div className="min-h-screen bg-background flex flex-col">
            <Navbar />
            <main className="flex-1 container mx-auto px-4 py-10 max-w-5xl">
                {!user ? (
                    <Card className="max-w-3xl mx-auto border-2 border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 mb-10 overflow-hidden relative shadow-2xl">
                        <CardContent className="p-10 text-center">
                            <div className="w-20 h-20 bg-primary/10 rounded-3xl flex items-center justify-center mx-auto mb-6">
                                <Target className="w-10 h-10 text-primary" />
                            </div>
                            <h2 className="text-3xl font-black mb-4 tracking-tight">Login REQUIRED</h2>
                            <p className="text-muted-foreground mb-8 text-lg max-w-md mx-auto">
                                Analysis and Roadmap features require a verified account. Please login to continue.
                            </p>
                            
                            <Button onClick={() => navigate("/login")} size="lg" className="px-12 h-14 text-lg font-black rounded-full hover:scale-105 transition-all">
                                Login Now
                            </Button>
                        </CardContent>
                    </Card>
                ) : !isPremium && !loading && (
                    <Card className="max-w-3xl mx-auto border-2 border-primary/30 bg-primary/5 mb-10 overflow-hidden relative shadow-2xl">
                        <div className="absolute top-0 right-0 p-4">
                            <Badge className="bg-amber-500 font-bold tracking-widest"><Zap className="w-3 h-3 mr-1 fill-white" /> PREMIUM</Badge>
                        </div>
                        <CardContent className="p-10 text-center">
                            <h2 className="text-3xl font-black mb-4">Unlimited Professional Access</h2>
                            <p className="text-muted-foreground mb-8 text-lg max-w-md mx-auto">
                                Unlock deep-level keyword matching and actionable skills mapping.
                            </p>
                            
                            <div className="grid sm:grid-cols-2 gap-4 mb-8 text-left max-w-lg mx-auto">
                                <div className="flex items-center gap-3 p-3 bg-background rounded-lg border border-primary/10">
                                    <CheckCircle2 className="text-primary w-5 h-5" />
                                    <span className="text-sm font-semibold">Bypass ATS Filtering</span>
                                </div>
                                <div className="flex items-center gap-3 p-3 bg-background rounded-lg border border-primary/10">
                                    <CheckCircle2 className="text-primary w-5 h-5" />
                                    <span className="text-sm font-semibold">Priority AI Analysis</span>
                                </div>
                            </div>

                            <Button onClick={handleUpgrade} size="lg" className="px-12 h-14 text-lg font-black rounded-full hover:scale-105 transition-all">
                                Unlock for ₹249
                            </Button>
                        </CardContent>
                    </Card>
                )}

                <div className={`space-y-8 ${(!user || !isPremium) ? 'opacity-30 blur-[4px] pointer-events-none select-none' : ''}`}>
                    <div className="text-center mb-10">
                        <div className="flex justify-center gap-3 mb-4">
                            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-1.5 rounded-full text-sm font-bold tracking-wider uppercase">
                                <Sparkles className="w-4 h-4" />
                                AI-Powered Intelligence
                            </div>
                        </div>
                        <h1 className="text-4xl font-black mb-3">
                            {mode === "analysis" ? "Premium ATS Scanner" : "Premium Career Roadmap"}
                        </h1>
                    </div>
                    {/* Mode Selector */}
                    <div className="flex justify-center mb-8">
                        <div className="bg-muted p-1 rounded-lg flex">
                            <Button variant={mode === "analysis" ? "default" : "ghost"} size="sm" onClick={() => setMode("analysis")}>
                                <FileText className="w-4 h-4 mr-2" /> ATS Analysis
                            </Button>
                            <Button variant={mode === "roadmap" ? "default" : "ghost"} size="sm" onClick={() => setMode("roadmap")}>
                                <Map className="w-4 h-4 mr-2" /> Career Roadmap
                            </Button>
                        </div>
                    </div>

                    <div className="bg-card border border-border/50 rounded-2xl p-6 mb-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-soft">
                        <div className="space-y-1 text-center md:text-left">
                            <h3 className="text-lg font-bold flex items-center gap-2 justify-center md:justify-start">
                                <Zap className="w-5 h-5 text-amber-500 fill-amber-500" />
                                Optimize for specific ATS
                            </h3>
                            <p className="text-sm text-muted-foreground">Selecting a specific target improves keyword matching for that system.</p>
                        </div>
                        <div className="w-full md:w-64">
                            <Select value={targetATS} onValueChange={setTargetATS}>
                                <SelectTrigger className="w-full h-12 bg-background border-2 border-primary/20 hover:border-primary/40 transition-colors">
                                    <SelectValue placeholder="Select Target ATS" />
                                </SelectTrigger>
                                <SelectContent className="max-h-[300px] z-[1001]">
                                    <SelectItem value="General">Universal (All Systems)</SelectItem>
                                    {atsList.map(ats => (
                                        <SelectItem key={ats} value={ats}>{ats}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6 pb-20">
                        <div className="space-y-4">
                            <Label className="text-xl font-black flex items-center gap-2">
                                <FileText className="text-primary w-6 h-6" /> Your Resume
                            </Label>
                            <FileUpload onTextExtracted={setResumeText} />
                            <Textarea 
                                placeholder="Paste your resume here..."
                                value={resumeText}
                                onChange={(e) => setResumeText(e.target.value)}
                                className="min-h-[350px] text-base leading-relaxed p-6 border-2 focus-visible:ring-primary shadow-sm rounded-2xl"
                            />
                        </div>
                        <div className="space-y-4">
                            <Label className="text-xl font-black flex items-center gap-2">
                                <Target className="text-primary w-6 h-6" /> Job Description
                            </Label>
                            <Textarea 
                                placeholder="Paste the job description here..."
                                value={jobDescription}
                                onChange={(e) => setJobDescription(e.target.value)}
                                className="min-h-[400px] text-base leading-relaxed p-6 border-2 focus-visible:ring-primary shadow-sm rounded-2xl"
                            />
                        </div>
                    </div>

                    <div className="flex justify-center">
                        <Button size="lg" onClick={handleAnalyze} disabled={loading} className="px-12 font-bold">
                            {loading ? <Loader2 className="animate-spin mr-2" /> : <Search className="mr-2" />}
                            {mode === "analysis" ? "Analyze" : "Generate Roadmap"}
                        </Button>
                    </div>
                </div>

                {roadmapResult && <SkillGapRoadmap result={roadmapResult} />}
                {result && (
                    <div className="mt-10 space-y-6">
                        <Card className="border-2 border-primary/20 text-center py-10 px-6">
                            <div className={`text-7xl font-black mb-2 ${getScoreColor(result.overallScore)}`}>
                                {result.overallScore}
                            </div>
                            <Badge variant="secondary" className="mb-4">
                                {getScoreLabel(result.overallScore)}
                            </Badge>
                            <p className="text-muted-foreground">{result.summary}</p>
                        </Card>
                    </div>
                )}

                <div className={`mt-20 border-t border-border/50 pt-16 ${(!user || !isPremium) ? 'opacity-30 blur-[4px]' : ''}`}>
                    <div className="text-center mb-10">
                        <Badge variant="outline" className="mb-4">SYSTEM COMPATIBILITY</Badge>
                        <h2 className="text-3xl font-black mb-3 text-slate-800 dark:text-slate-100">Supports 25+ Global ATS Systems</h2>
                        <p className="text-muted-foreground max-w-2xl mx-auto">
                            Our AI is trained on parsing schemas from major recruitment platforms ensuring your resume bypasses automated filters.
                        </p>
                    </div>
                    
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                        {atsList.slice(0, 18).map(ats => (
                            <div key={ats} className="p-4 rounded-xl border border-border/50 bg-card/50 text-center text-sm font-semibold text-slate-600 dark:text-slate-400 hover:border-primary/30 hover:bg-primary/5 transition-all">
                                {ats}
                            </div>
                        ))}
                        <div className="p-4 rounded-xl border border-dashed border-border flex items-center justify-center text-xs font-bold text-muted-foreground">
                            +10 MORE
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
