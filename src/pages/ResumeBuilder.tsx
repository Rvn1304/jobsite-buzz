import React from 'react';
import ResumeWizard from '../components/ResumeWizard';
import { Sparkles } from 'lucide-react';

const ResumeBuilder = () => {
    return (
        <div className="w-full max-w-7xl mx-auto p-4 md:p-8 animate-fade-in-up">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
                <div>
                    <h1 className="text-4xl font-black mb-2 bg-gradient-to-r from-white to-white/60 bg-clip-text text-transparent">
                        AI Resume Builder
                    </h1>
                    <p className="text-slate-400 font-medium">Craft a job-winning resume in minutes with AI-guided precision.</p>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/20 rounded-2xl">
                    <Sparkles className="w-5 h-5 text-primary" />
                    <span className="text-sm font-black text-primary">ATS-Score Enabled</span>
                </div>
            </div>
            
            <ResumeWizard />
        </div>
    );
};

export default ResumeBuilder;
