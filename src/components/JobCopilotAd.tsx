import React, { useEffect, useState } from 'react';
import GlassCard from './GlassCard';

const JobCopilotAd = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        // Delay visualization slightly for a smoother entry
        const timer = setTimeout(() => setIsVisible(true), 500);
        return () => clearTimeout(timer);
    }, []);

    return (
        <div style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
            transition: 'opacity 0.6s ease-out, transform 0.6s ease-out',
            marginTop: '2rem' // Add some spacing from other content
        }}>
            <GlassCard
                className="jobcopilot-ad-card"
                style={{
                    background: 'linear-gradient(135deg, rgba(88, 28, 135, 0.45) 0%, rgba(46, 16, 101, 0.7) 100%)', // Deep purple gradient
                    border: '1px solid rgba(167, 139, 250, 0.3)', // Light accent border
                    padding: '2rem',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    textAlign: 'center',
                    gap: '1.2rem',
                    position: 'relative',
                    overflow: 'hidden',
                    boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.37)'
                } as React.CSSProperties}
            >
                {/* Decorative elements behind text */}
                <div style={{
                    position: 'absolute',
                    top: '-20%',
                    left: '-10%',
                    width: '150px',
                    height: '150px',
                    background: 'radial-gradient(circle, rgba(139, 92, 246, 0.4) 0%, rgba(0,0,0,0) 70%)',
                    borderRadius: '50%',
                    filter: 'blur(40px)',
                    zIndex: 0
                }}></div>

                <div style={{ width: '100%', position: 'relative', zIndex: 1 }}>
                    <h2 style={{
                        fontSize: '2rem',
                        margin: '0 0 0.5rem 0',
                        background: 'linear-gradient(to right, #e9d5ff, #c084fc)', // Light purple text gradient
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        fontWeight: '800',
                        letterSpacing: '-0.5px'
                    }}>
                        🤖 Supercharge Your Job Search
                    </h2>

                    <p style={{
                        fontSize: '1.1rem',
                        color: '#e9d5ff',
                        opacity: 0.9,
                        lineHeight: '1.6',
                        maxWidth: '600px',
                        margin: '0 auto 1.5rem auto'
                    }}>
                        Tired of applying manually? Let <strong>JobCopilot AI</strong> automate your applications.
                        Find remote jobs, auto-fill forms, and get hired faster.
                    </p>

                    <div style={{
                        display: 'flex',
                        gap: '1.5rem',
                        justifyContent: 'center',
                        marginBottom: '1.5rem',
                        flexWrap: 'wrap'
                    }}>
                        {['🚀 Auto-Apply', '📄 AI Resume Builder', '🌍 Remote Jobs', '💼 Application Tracker'].map((feature, i) => (
                            <span key={i} style={{
                                background: 'rgba(255, 255, 255, 0.1)',
                                padding: '0.4rem 0.8rem',
                                borderRadius: '20px',
                                fontSize: '0.85rem',
                                color: '#ddd6fe',
                                border: '1px solid rgba(255,255,255,0.1)'
                            }}>
                                {feature}
                            </span>
                        ))}
                    </div>

                    <a
                        href="https://jobcopilot.com/?linkId=lp_494205&sourceId=rvn&tenantId=jobcopilot"
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                            display: 'inline-block',
                            background: 'linear-gradient(90deg, #7c3aed, #6d28d9)', // Vibrant purple button
                            color: 'white',
                            padding: '1rem 2.5rem',
                            borderRadius: '50px',
                            textDecoration: 'none',
                            fontWeight: 'bold',
                            fontSize: '1.1rem',
                            boxShadow: '0 4px 15px rgba(124, 58, 237, 0.5)',
                            border: '1px solid rgba(255,255,255,0.2)',
                            transition: 'all 0.3s ease'
                        }}
                        onMouseOver={e => {
                            e.currentTarget.style.transform = 'translateY(-2px)';
                            e.currentTarget.style.boxShadow = '0 6px 20px rgba(124, 58, 237, 0.7)';
                        }}
                        onMouseOut={e => {
                            e.currentTarget.style.transform = 'translateY(0)';
                            e.currentTarget.style.boxShadow = '0 4px 15px rgba(124, 58, 237, 0.5)';
                        }}
                    >
                        Try JobCopilot for Free &rarr;
                    </a>

                    <p style={{ marginTop: '1rem', fontSize: '0.8rem', color: '#a78bfa', opacity: 0.7 }}>
                        *Join thousands of job seekers landing interviews daily.
                    </p>
                </div>
            </GlassCard>
        </div>
    );
};

export default JobCopilotAd;
