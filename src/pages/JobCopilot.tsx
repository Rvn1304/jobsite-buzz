import React from 'react';
import InterviewPrep from '../components/InterviewPrep';

export const JobCopilot = () => {
    return (
        <div className="w-full max-w-7xl mx-auto p-4 animate-fade-in-up">
            <h1 className="text-3xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                Job Copilot & Interview Prep
            </h1>
            <InterviewPrep />
        </div>
    );
};

