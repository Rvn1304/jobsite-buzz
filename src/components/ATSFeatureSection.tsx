import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { CheckCircle2, XCircle, FileText, ScanLine, ArrowRight } from "lucide-react";

export default function ATSFeatureSection() {
    const navigate = useNavigate();

    return (
        <section className="py-20 bg-gradient-to-b from-background to-secondary/20 overflow-hidden relative">
            {/* Background decoration */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-1/4 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-x-1/2"></div>
                <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl translate-x-1/2"></div>
            </div>

            <div className="container mx-auto px-4 relative z-10">
                <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">

                    {/* Content */}
                    <div className="flex-1 text-center lg:text-left">
                        <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-semibold mb-6">
                            <ScanLine className="w-4 h-4" />
                            New Feature
                        </div>
                        <h2 className="text-3xl md:text-5xl font-bold mb-6 text-foreground leading-tight">
                            Is Your Resume <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-600">ATS-Proof?</span>
                        </h2>
                        <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto lg:mx-0">
                            75% of resumes are rejected by Applicant Tracking Systems before a human ever sees them.
                            Our AI-powered scanner mimics top enterprise ATS algorithms to score your resume and reveal exactly what's missing.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                            <Button
                                size="lg"
                                onClick={() => navigate('/ats-analyzer')}
                                className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-lg rounded-xl shadow-lg hover:shadow-xl transition-all"
                            >
                                Scan My Resume Free
                                <ArrowRight className="ml-2 w-5 h-5" />
                            </Button>
                        </div>

                        <div className="mt-8 grid grid-cols-2 gap-4 max-w-sm mx-auto lg:mx-0 text-left">
                            <div className="flex items-center gap-2 text-sm text-foreground/80">
                                <CheckCircle2 className="w-4 h-4 text-green-500" />
                                Keyword Analysis
                            </div>
                            <div className="flex items-center gap-2 text-sm text-foreground/80">
                                <CheckCircle2 className="w-4 h-4 text-green-500" />
                                Formatting Check
                            </div>
                            <div className="flex items-center gap-2 text-sm text-foreground/80">
                                <CheckCircle2 className="w-4 h-4 text-green-500" />
                                Score & Feedback
                            </div>
                            <div className="flex items-center gap-2 text-sm text-foreground/80">
                                <CheckCircle2 className="w-4 h-4 text-green-500" />
                                Instant Results
                            </div>
                        </div>
                    </div>

                    {/* Graphical Representation */}
                    <div className="flex-1 w-full max-w-xl">
                        <div className="relative">
                            {/* Back Card */}
                            <div className="absolute -inset-1 bg-gradient-to-r from-primary to-purple-600 rounded-2xl blur opacity-30 animate-pulse"></div>

                            <div className="relative bg-card border border-border/50 rounded-2xl shadow-2xl overflow-hidden">
                                {/* Header */}
                                <div className="bg-muted/50 border-b border-border/50 p-4 flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <div className="w-3 h-3 rounded-full bg-red-500"></div>
                                        <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                                        <div className="w-3 h-3 rounded-full bg-green-500"></div>
                                    </div>
                                    <div className="text-xs font-mono text-muted-foreground">analysis_result.json</div>
                                </div>

                                {/* Body */}
                                <div className="p-6 space-y-6">
                                    {/* Score */}
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <p className="text-sm text-muted-foreground">Overall ATS Score</p>
                                            <p className="text-4xl font-bold text-foreground">92<span className="text-lg text-muted-foreground">/100</span></p>
                                        </div>
                                        <div className="h-16 w-16 rounded-full border-4 border-green-500 flex items-center justify-center bg-green-500/10">
                                            <CheckCircle2 className="w-8 h-8 text-green-500" />
                                        </div>
                                    </div>

                                    {/* Progress Bars */}
                                    <div className="space-y-3">
                                        <div>
                                            <div className="flex justify-between text-xs mb-1">
                                                <span className="font-medium">Keywords</span>
                                                <span className="text-green-600">95%</span>
                                            </div>
                                            <div className="h-2 bg-muted rounded-full overflow-hidden">
                                                <div className="h-full bg-green-500 w-[95%]"></div>
                                            </div>
                                        </div>
                                        <div>
                                            <div className="flex justify-between text-xs mb-1">
                                                <span className="font-medium">Formatting</span>
                                                <span className="text-green-600">88%</span>
                                            </div>
                                            <div className="h-2 bg-muted rounded-full overflow-hidden">
                                                <div className="h-full bg-green-500 w-[88%]"></div>
                                            </div>
                                        </div>
                                        <div>
                                            <div className="flex justify-between text-xs mb-1">
                                                <span className="font-medium">Impact</span>
                                                <span className="text-yellow-600">74%</span>
                                            </div>
                                            <div className="h-2 bg-muted rounded-full overflow-hidden">
                                                <div className="h-full bg-yellow-500 w-[74%]"></div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Feedback Snippet */}
                                    <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-3">
                                        <div className="flex gap-2 text-xs text-red-600 font-medium mb-1">
                                            <XCircle className="w-4 h-4" />
                                            Critical Issue Found
                                        </div>
                                        <p className="text-xs text-muted-foreground">
                                            Missing key certification: "PMP" or "Scrum Master" required for this Senior PM role.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Float Element */}
                            <div className="absolute -bottom-6 -left-6 bg-background border border-border p-4 rounded-xl shadow-xl flex items-center gap-3 animate-bounce hidden md:flex">
                                <div className="bg-green-100 p-2 rounded-lg text-green-600">
                                    <FileText className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="text-xs text-muted-foreground">Resume parsed</p>
                                    <p className="text-sm font-bold">Successfully</p>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
