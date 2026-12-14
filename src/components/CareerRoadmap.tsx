import React, { useState, useEffect } from 'react';
import GlassCard from './GlassCard';
import PaymentButton from './PaymentButton';

interface Step {
    title: string;
    desc: string;
    status: 'completed' | 'current' | 'upcoming';
}

interface CareerRoadmapProps {
    initialSkills?: string[];
    gaps?: string[];
    fullRoadmap?: {
        summary: string;
        currentLevel: string;
        matchPercentage: number;
        roadmap: Array<{
            phase: string;
            timeframe: string;
            title: string;
            goals: Array<{
                goal: string;
                actions: string[];
                resources?: string[];
            }>;
        }>;
        certifications: Array<{
            name: string;
            provider: string;
            priority: string;
        }>;
    };
}

const CareerRoadmap = ({ initialSkills = [], gaps = [], fullRoadmap }: CareerRoadmapProps) => {
    const [isPremium, setIsPremium] = useState(false);
    const [roadmapSteps, setRoadmapSteps] = useState<Step[]>([]);

    useEffect(() => {
        if (fullRoadmap) {
            const steps: Step[] = fullRoadmap.roadmap.map((phase, idx) => ({
                title: `${phase.title} (${phase.timeframe})`,
                desc: phase.goals.map(g => `**${g.goal}**: ${g.actions.join(', ')}`).join('<br/>'),
                status: idx === 0 ? 'current' : 'upcoming'
            }));
            setRoadmapSteps(steps);
            return;
        }

        if (gaps && gaps.length > 0) {
            const dynamicSteps: Step[] = [
                { title: 'Current Skills', desc: initialSkills.join(', ') || 'Identifying your foundation...', status: 'completed' },
                ...gaps.map((gap, index) => ({
                    title: `Master ${gap.split('**')[1] || gap}`,
                    desc: gap,
                    status: index === 0 ? 'current' : 'upcoming' as 'current' | 'upcoming'
                }))
            ];
            setRoadmapSteps(dynamicSteps);
        } else {
            setRoadmapSteps([
                { title: 'Learn the Basics', desc: 'HTML, CSS, JavaScript', status: 'completed' },
                { title: 'Frontend Frameworks', desc: 'React, Vue, or Angular', status: 'current' },
                { title: 'Backend Development', desc: 'Node.js, Databases, APIs', status: 'upcoming' },
                { title: 'DevOps & Deployment', desc: 'Docker, AWS, CI/CD', status: 'upcoming' },
            ]);
        }
    }, [gaps, initialSkills, fullRoadmap]);

    const handlePaymentSuccess = (response: any) => {
        alert("Payment Successful! Premium Roadmap Unlocked.");
        setIsPremium(true);
    };

    return (
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <GlassCard style={{ marginBottom: '2rem' }}>
                <h2 className="text-2xl font-bold">
                    {fullRoadmap ? "Personalized Career Roadmap" : "Personalized Growth Path"}
                </h2>
                {fullRoadmap && (
                    <div className="mt-2 flex items-center gap-4">
                        <div className="bg-orange-500/10 border border-orange-500/20 px-3 py-1 rounded-full text-sm font-bold text-orange-400">
                            Fit: {fullRoadmap.matchPercentage}%
                        </div>
                        <div className="opacity-60 text-sm">Level: {fullRoadmap.currentLevel}</div>
                    </div>
                )}
                <p className="opacity-80 mt-3 italic">
                    {fullRoadmap ? fullRoadmap.summary : (gaps.length > 0 
                        ? `We've identified ${gaps.length} key areas to bridge your skill gaps.` 
                        : "Follow this path to become a Full Stack Developer.")}
                </p>
            </GlassCard>

            <div style={{ position: 'relative', paddingLeft: '2rem', borderLeft: '2px solid rgba(255,255,255,0.1)' }}>
                {roadmapSteps.map((step, index) => (
                    <div key={index} style={{ marginBottom: '2rem', position: 'relative' }}>
                        <div style={{
                            position: 'absolute',
                            left: '-2.6rem',
                            top: '0',
                            width: '20px',
                            height: '20px',
                            borderRadius: '50%',
                            background: step.status === 'completed' ? '#4ade80' : step.status === 'current' ? '#60a5fa' : '#94a3b8',
                            border: '4px solid #1a1a1a'
                        }} />
                        <GlassCard style={{ opacity: step.status === 'upcoming' ? 0.6 : 1 }}>
                            <h3 style={{ marginBottom: '0.5rem', fontWeight: 'bold' }}>{step.title}</h3>
                            <p dangerouslySetInnerHTML={{ __html: step.desc.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
                            <span style={{
                                display: 'inline-block',
                                marginTop: '1rem',
                                fontSize: '0.8rem',
                                padding: '0.2rem 0.6rem',
                                borderRadius: '4px',
                                background: step.status === 'completed' ? 'rgba(74, 222, 128, 0.2)' : step.status === 'current' ? 'rgba(96, 165, 250, 0.2)' : 'rgba(148, 163, 184, 0.2)',
                                color: step.status === 'completed' ? '#4ade80' : step.status === 'current' ? '#60a5fa' : '#94a3b8'
                            }}>
                                {step.status.toUpperCase()}
                            </span>
                        </GlassCard>
                    </div>
                ))}
            </div>

            {fullRoadmap && fullRoadmap.certifications.length > 0 && (
                <div className="mt-8">
                    <h3 className="text-xl font-bold mb-4">Recommended Certifications</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {fullRoadmap.certifications.map((cert, i) => (
                            <GlassCard key={i} className="p-4 border-t-2 border-t-orange-500/50">
                                <h4 className="font-bold text-orange-400">{cert.name}</h4>
                                <p className="text-xs opacity-60">{cert.provider}</p>
                            </GlassCard>
                        ))}
                    </div>
                </div>
            )}

            <div style={{ marginTop: '3rem', textAlign: 'center' }}>
                <GlassCard style={{ background: isPremium ? 'rgba(74, 222, 128, 0.1)' : 'rgba(255, 255, 255, 0.05)', border: isPremium ? '1px solid #4ade80' : '1px solid rgba(255,255,255,0.1)' }}>
                    <h2 className="text-2xl font-bold">🚀 Advanced Masterclass</h2>
                    <p style={{ marginBottom: '1.5rem' }}>
                        {isPremium
                            ? "Access functionality: System Design, Microservices, and Cloud Native Architecture."
                            : "Unlock the advanced roadmap to master System Design and Cloud Architecture."}
                    </p>

                    {!isPremium ? (
                        <PaymentButton
                            amount={4999}
                            productDescription="Advanced Full Stack Masterclass"
                            onSuccess={handlePaymentSuccess}
                            customText="Unlock Premium Mastery"
                            customStyle={{}}
                        />
                    ) : (
                        <button style={{
                            background: '#4ade80',
                            color: '#064e3b',
                            border: 'none',
                            padding: '10px 20px',
                            borderRadius: '8px',
                            fontWeight: 'bold',
                            cursor: 'default'
                        }}>
                            Unlocked ✓
                        </button>
                    )}
                </GlassCard>
            </div>

            <div style={{ height: '2rem' }}></div>
        </div>
    );
};

export default CareerRoadmap;
