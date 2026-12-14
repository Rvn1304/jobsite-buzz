import React from 'react';
import RecruiterForm from './RecruiterForm';
import CandidateForm from './CandidateForm';

interface OnboardingFlowProps {
    userId: string;
    email: string;
    role: 'candidate' | 'recruiter';
    onComplete: () => void;
}

const OnboardingFlow: React.FC<OnboardingFlowProps> = ({ userId, email, role, onComplete }) => {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-md overflow-y-auto">
            <div className="w-full max-w-4xl py-10">
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#39FF14] via-[#0FF0FC] to-[#1F51FF] mb-2">
                        Welcome to jobsite.buzz!
                    </h1>
                    <p className="text-muted-foreground">
                        Let's get your profile set up so you can start {role === 'recruiter' ? 'hiring' : 'applying'}.
                    </p>
                </div>

                {role === 'recruiter' ? (
                    <RecruiterForm userId={userId} email={email} onComplete={onComplete} />
                ) : (
                    <CandidateForm userId={userId} email={email} onComplete={onComplete} />
                )}
            </div>
        </div>
    );
};

export default OnboardingFlow;
