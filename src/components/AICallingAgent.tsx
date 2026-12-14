import React, { useState } from 'react';
import GlassCard from './GlassCard';
import PaymentButton from './PaymentButton';

const AICallingAgent = ({ onPostJobClick }: { onPostJobClick?: () => void }) => {
    const [isPremiumPaid, setIsPremiumPaid] = useState(false);

    const handlePaymentSuccess = () => {
        setIsPremiumPaid(true);
        // After payment, automatically trigger the post job flow
        if (onPostJobClick) onPostJobClick();
    };

    return (
        <div style={{ maxWidth: '1200px', margin: '0 auto', color: 'white' }}>

            <div style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '4rem',
                minHeight: '80vh',
                padding: '2rem'
            }}>

                {/* Left Content */}
                <div style={{ flex: 1, minWidth: '300px' }}>
                    <div style={{
                        display: 'inline-block',
                        background: 'linear-gradient(90deg, #a78bfa, #f472b6)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        fontWeight: 'bold',
                        marginBottom: '1rem',
                        letterSpacing: '1px'
                    }}>
                        🤖 JOB WITH AI CALLING AGENT
                    </div>

                    <h1 style={{ fontSize: '3.5rem', lineHeight: '1.2', marginBottom: '2rem' }}>
                        AI Calling Agent interviews and shortlists candidates 24/7
                    </h1>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <DetailsSummary title="Post a Premium job with AI Calling Agent" />
                        <DetailsSummary title="AI agent calls candidates on your behalf 24/7" isOpen={true}>
                            Interviews all interested candidates. Follows up 5 times via call, whatsapp & email even after work hours.
                        </DetailsSummary>
                        <DetailsSummary title="Gives you a ready shortlist of top candidates" />
                    </div>

                    {!isPremiumPaid ? (
                        <div style={{ marginTop: '3rem' }}>
                            <PaymentButton
                                amount={4999}
                                productDescription="Premium AI Job Posting"
                                onSuccess={handlePaymentSuccess}
                                customText="Post a job now"
                                customStyle={{
                                    padding: '1.2rem 2.5rem',
                                    fontSize: '1.1rem',
                                    background: '#1F8268',
                                    color: 'white',
                                    border: 'none',
                                    borderRadius: '8px',
                                    fontWeight: 'bold',
                                    cursor: 'pointer'
                                }}
                            />
                            <p style={{ marginTop: '0.5rem', fontSize: '0.8rem', color: '#cbd5e1' }}>
                                Premium Service: ₹4999 / Job
                            </p>
                        </div>
                    ) : (
                        <button
                            onClick={onPostJobClick}
                            className="btn-primary"
                            style={{
                                marginTop: '3rem',
                                padding: '1.2rem 2.5rem',
                                fontSize: '1.1rem',
                                background: '#1F8268',
                                cursor: 'pointer'
                            }}
                        >
                            Post a job now (Unlocked)
                        </button>
                    )}
                </div>

                {/* Right Visual (The Card) */}
                <div style={{ flex: 1, minWidth: '300px', display: 'flex', justifyContent: 'center' }}>
                    <GlassCard style={{
                        background: 'linear-gradient(135deg, rgba(230, 230, 255, 0.1), rgba(255, 230, 250, 0.1))',
                        padding: '3rem',
                        borderRadius: '30px',
                        border: '1px solid rgba(255,255,255,0.2)',
                        width: '100%',
                        maxWidth: '550px',
                        position: 'relative'
                    }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                            {/* AI Avatar */}
                            <div style={{ textAlign: 'center' }}>
                                <div style={{
                                    width: '120px', height: '120px', borderRadius: '50%',
                                    background: 'url(https://img.freepik.com/free-photo/portrait-young-indian-woman-business-clothes_23-2149257691.jpg?w=400) center/cover',
                                    border: '4px solid #a78bfa',
                                    margin: '0 auto 1rem auto',
                                    boxShadow: '0 0 20px rgba(167, 139, 250, 0.5)'
                                }}></div>
                                <h3 style={{ color: '#a78bfa' }}>AI Calling Agent 🧞‍♀️</h3>
                            </div>

                            {/* Waveform Visualization */}
                            <div style={{ flex: 1, height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px' }}>
                                {[...Array(10)].map((_, i) => (
                                    <div key={i} style={{
                                        width: '4px',
                                        height: `${Math.random() * 30 + 10}px`,
                                        background: i % 2 === 0 ? '#a78bfa' : '#f472b6',
                                        borderRadius: '2px',
                                        animation: `wave 1s infinite ${i * 0.1}s`
                                    }}></div>
                                ))}
                            </div>

                            {/* Candidate Avatar */}
                            <div style={{ textAlign: 'center' }}>
                                <div style={{
                                    width: '120px', height: '120px', borderRadius: '50%',
                                    background: 'url(https://img.freepik.com/free-photo/young-man-wearing-blue-outfit-looking-confident_1298-291.jpg?w=400) center/cover',
                                    border: '4px solid white',
                                    margin: '0 auto 1rem auto'
                                }}></div>
                                <h3>Candidate</h3>
                            </div>
                        </div>

                        {/* Call Controls */}
                        <div style={{
                            background: 'rgba(255,255,255,0.1)',
                            borderRadius: '20px',
                            padding: '1rem',
                            display: 'flex',
                            justifyContent: 'space-around',
                            alignItems: 'center'
                        }}>
                            <div style={{ textAlign: 'center', fontSize: '0.8rem', opacity: 0.7 }}>
                                🎤<br />Mute
                            </div>
                            <div style={{ textAlign: 'center' }}>
                                <div style={{ fontWeight: 'bold', fontSize: '1.2rem', marginBottom: '0.5rem' }}>00:09</div>
                                <button style={{
                                    background: '#ef4444', color: 'white', border: 'none',
                                    padding: '0.5rem 2rem', borderRadius: '20px', cursor: 'pointer'
                                }}>End Call</button>
                            </div>
                            <div style={{ textAlign: 'center', fontSize: '0.8rem', opacity: 0.7 }}>
                                🔊<br />Speaker
                            </div>
                        </div>
                    </GlassCard>
                </div>
            </div>

            <style>
                {`
                    @keyframes wave {
                        0%, 100% { transform: scaleY(1); }
                        50% { transform: scaleY(0.5); }
                    }
                `}
            </style>
        </div>
    );
};

const DetailsSummary = ({ title, isOpen = false, children }: { title: string; isOpen?: boolean; children?: React.ReactNode }) => (
    <div style={{
        borderBottom: '1px solid rgba(255,255,255,0.1)',
        paddingBottom: '1rem'
    }}>
        <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            cursor: 'pointer',
            fontWeight: 'bold',
            fontSize: '1.2rem'
        }}>
            <span>{title}</span>
            <span>{isOpen ? '−' : '+'}</span>
        </div>
        {isOpen && children && (
            <div style={{
                marginTop: '1rem',
                color: '#cbd5e1',
                lineHeight: '1.6',
                fontSize: '1rem'
            }}>
                {children}
            </div>
        )}
    </div>
);

export default AICallingAgent;
