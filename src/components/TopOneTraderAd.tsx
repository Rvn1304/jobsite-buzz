import React, { useState, useEffect } from 'react';
import GlassCard from './GlassCard';

const TopOneTraderAd = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => setIsVisible(true), 800);
        return () => clearTimeout(timer);
    }, []);

    return (
        <div style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
            transition: 'opacity 0.6s ease-out, transform 0.6s ease-out',
            marginTop: '2rem',
            marginBottom: '2rem'
        }}>
            <GlassCard
                style={{
                    background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
                    border: '1px solid rgba(234, 179, 8, 0.3)', // Gold border
                    padding: '2rem',
                    position: 'relative',
                    overflow: 'hidden',
                    display: 'flex',
                    flexDirection: 'column', // Mobile first
                    gap: '1.5rem',
                    alignItems: 'center',
                    boxShadow: '0 10px 40px -10px rgba(0,0,0,0.5)'
                } as React.CSSProperties}
            >
                {/* Background FX */}
                <div style={{
                    position: 'absolute',
                    top: 0,
                    right: 0,
                    width: '300px',
                    height: '300px',
                    background: 'radial-gradient(circle, rgba(234, 179, 8, 0.15) 0%, rgba(0,0,0,0) 70%)',
                    transform: 'translate(30%, -30%)',
                    pointerEvents: 'none'
                }}></div>

                <div style={{ textAlign: 'center', zIndex: 1, maxWidth: '600px' }}>
                    <div style={{
                        display: 'inline-block',
                        background: 'rgba(234, 179, 8, 0.2)',
                        color: '#fbbf24',
                        padding: '0.3rem 0.8rem',
                        borderRadius: '20px',
                        fontSize: '0.8rem',
                        fontWeight: 'bold',
                        marginBottom: '1rem',
                        border: '1px solid rgba(234, 179, 8, 0.3)'
                    }}>
                        💰 PROPRIETARY TRADING
                    </div>

                    <h2 style={{
                        fontSize: '2rem',
                        margin: '0 0 0.5rem 0',
                        background: 'linear-gradient(to right, #fbbf24, #f59e0b)', // Gold gradient
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        fontWeight: '800'
                    }}>
                        Get Funded up to $200k
                    </h2>

                    <p style={{ color: '#cbd5e1', fontSize: '1.1rem', lineHeight: '1.6', marginBottom: '1.5rem' }}>
                        Prove your skills and trade with our capital. Keep up to <strong>90% of the profits</strong>. No risk to your own funds.
                    </p>

                    <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
                        <div style={featureStyle}>🚀 Fast Funding</div>
                        <div style={featureStyle}>💸 Weekly Payouts</div>
                        <div style={featureStyle}>🛡️ Zero Risk</div>
                    </div>

                    <a
                        href="https://toponetrader.trackdesk.com/sign-up?referralAccountId=17c92dfa-4add-4de4-b0ca-231c44247804"
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            background: 'linear-gradient(45deg, #fbbf24, #d97706)',
                            color: '#0f172a',
                            padding: '1rem 2rem',
                            borderRadius: '50px',
                            textDecoration: 'none',
                            fontWeight: 'bold',
                            fontSize: '1.1rem',
                            boxShadow: '0 4px 20px rgba(245, 158, 11, 0.4)',
                            transition: 'transform 0.2s, box-shadow 0.2s',
                        }}
                        onMouseOver={e => {
                            e.currentTarget.style.transform = 'scale(1.05)';
                            e.currentTarget.style.boxShadow = '0 6px 25px rgba(245, 158, 11, 0.6)';
                        }}
                        onMouseOut={e => {
                            e.currentTarget.style.transform = 'scale(1)';
                            e.currentTarget.style.boxShadow = '0 4px 20px rgba(245, 158, 11, 0.4)';
                        }}
                    >
                        <span>Start Trading Challenge</span>
                        <span>arrow_forward</span>
                    </a>
                </div>
            </GlassCard>
        </div>
    );
};

const featureStyle: React.CSSProperties = {
    background: 'rgba(255,255,255,0.05)',
    border: '1px solid rgba(255,255,255,0.1)',
    padding: '0.5rem 1rem',
    borderRadius: '8px',
    fontSize: '0.9rem',
    color: '#e2e8f0'
};

export default TopOneTraderAd;
