import React, { useState } from 'react';
import GlassCard from './GlassCard';

import ATSChecker from './ATSChecker';
import PaymentButton from './PaymentButton';

// CSS-based Resume Thumbnail Component for visual previews
interface ResumeThumbnailProps {
    type: string;
    color?: string;
}

const ResumeThumbnail = ({ type, color = '#3b82f6' }: ResumeThumbnailProps) => {
    const paperStyle: React.CSSProperties = {
        width: '120px',
        height: '170px',
        background: 'white',
        borderRadius: '2px',
        padding: '10px',
        display: 'flex',
        flexDirection: 'column' as const,
        gap: '6px',
        boxShadow: '0 4px 6px rgba(0,0,0,0.2)',
        position: 'relative' as const,
        marginBottom: '1rem',
        overflow: 'hidden'
    };

    const lineStyle: React.CSSProperties = { height: '3px', background: '#e2e8f0', borderRadius: '2px', width: '100%' };
    const blockStyle: React.CSSProperties = { background: '#cbd5e1', borderRadius: '2px' }; // Fallback gray
    const accentStyle: React.CSSProperties = { background: color, borderRadius: '2px' };

    if (type === 'ats') {
        // Simple Top-Down
        return (
            <div style={paperStyle}>
                <div style={{ ...blockStyle, height: '15px', width: '60%', background: '#334155', margin: '0 auto 5px auto' }}></div>
                <div style={{ ...lineStyle, width: '40%', margin: '0 auto' }}></div>
                <div style={{ marginTop: '10px' }}></div>
                <div style={{ ...accentStyle, height: '4px', width: '30%', marginBottom: '2px' }}></div>
                <div style={lineStyle}></div>
                <div style={lineStyle}></div>
                <div style={lineStyle}></div>
                <div style={{ marginTop: '5px' }}></div>
                <div style={{ ...accentStyle, height: '4px', width: '30%', marginBottom: '2px' }}></div>
                <div style={lineStyle}></div>
                <div style={{ ...lineStyle, width: '80%' }}></div>
            </div>
        );
    }
    if (type === 'modern') {
        // Sidebar layout
        return (
            <div style={{ ...paperStyle, flexDirection: 'row' as const, gap: '5px', padding: 0 }}>
                <div style={{ width: '30%', background: '#334155', height: '100%', padding: '5px', display: 'flex', flexDirection: 'column' as const, gap: '5px' }}>
                    <div style={{ ...accentStyle, height: '20px', width: '20px', borderRadius: '50%', margin: '0 auto' }}></div>
                    <div style={{ ...lineStyle, background: 'rgba(255,255,255,0.2)' }}></div>
                    <div style={{ ...lineStyle, background: 'rgba(255,255,255,0.2)' }}></div>
                    <div style={{ ...lineStyle, background: 'rgba(255,255,255,0.2)', marginTop: '10px' }}></div>
                </div>
                <div style={{ width: '70%', padding: '10px', display: 'flex', flexDirection: 'column' as const, gap: '5px' }}>
                    <div style={{ ...blockStyle, height: '10px', width: '80%', background: '#475569' }}></div>
                    <div style={{ ...lineStyle, width: '100%' }}></div>
                    <div style={{ ...lineStyle, width: '90%' }}></div>
                    <div style={{ ...accentStyle, height: '4px', width: '40%', marginTop: '5px' }}></div>
                    <div style={lineStyle}></div>
                    <div style={lineStyle}></div>
                </div>
            </div>
        );
    }
    if (type === 'creative') {
        // Header with Color
        return (
            <div style={{ ...paperStyle, padding: 0 }}>
                <div style={{ height: '30px', background: color, width: '100%', marginBottom: '5px' }}></div>
                <div style={{ padding: '0 10px', display: 'flex', flexDirection: 'column', gap: '5px' }}>
                    <div style={{ ...blockStyle, height: '8px', width: '40%', background: '#1e293b' }}></div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5px' }}>
                        <div style={lineStyle}></div>
                        <div style={lineStyle}></div>
                    </div>
                    <div style={{ ...accentStyle, height: '3px', width: '20%', marginTop: '5px' }}></div>
                    <div style={lineStyle}></div>
                    <div style={lineStyle}></div>
                </div>
            </div>
        );
    }
    // Default
    return <div style={paperStyle}></div>;
};

const LAYOUT_TYPES = [
    { type: 'ats', name: 'International Standard', desc: 'Globally accepted format for MNCs.', contentConfig: 'ats' },
    { type: 'modern', name: 'Modern Split', desc: 'Visual sidebar layout for Skills', contentConfig: 'modern' },
    { type: 'creative', name: 'Bold Header', desc: 'Stands out for creative roles', contentConfig: 'creative' }
];

const THEME_COLORS = [
    { name: 'Azure', color: '#3b82f6' },
    { name: 'Emerald', color: '#10b981' },
    { name: 'Violet', color: '#8b5cf6' },
    { name: 'Coral', color: '#f43f5e' },
    { name: 'Slate', color: '#64748b' }
];

// Content Templates
const CONTENT_VARS: Record<string, string> = {
    ats: `[FULL NAME]
[City, State, Zip] | [Phone Number] | [Email Address] | [LinkedIn]

SUMMARY
Driven professional with...

EXPERIENCE
[Job Title] | [Company]...`,
    modern: `[FULL NAME]
[Email] | [Portfolio]

SKILLS
- React, Node.js...
- Design, UX...

PROJECTS
[Project A]...`,
    creative: `[FULL NAME]
[Phone] | [Email]

OBJECTIVE
To create impactful...

ACHIEVEMENTS
- Winner of...
- Led team...`
};

interface Template {
    id: number;
    title: string;
    type?: string;
    themeColor?: string;
    desc: string;
    icon?: string;
    isPremium?: boolean;
    content: string;
}

// Generate 15 Variations
const RESUME_TEMPLATES: Template[] = [];
let count = 0;
LAYOUT_TYPES.forEach(layout => {
    THEME_COLORS.forEach(theme => {
        RESUME_TEMPLATES.push({
            id: count,
            title: `${layout.name} - ${theme.name}`,
            type: layout.type,
            themeColor: theme.color,
            desc: layout.desc,
            icon: '📄', // Fallback
            isPremium: count >= 2, // First 2 are free
            content: CONTENT_VARS[layout.contentConfig]
        });
        count++;
    });
});

const COVER_LETTER_TEMPLATES = [
    {
        title: 'International Standard',
        desc: 'Direct, formal, and polite. Safe for any corporate job.',
        icon: '✉️',
        content: `Subject: Application for [Job Title] - [Your Name]

Dear Hiring Manager,

I am writing to express my strong interest in the [Job Title] position at [Company Name], as advertised on [Where you found the job]. With [Number] years of experience in [Field] and a proven track record in [Key Skill], I am confident in my ability to contribute effectively to your team.

In my current role at [Current Company], I have successfully [Key Achievement]. I have developed strong skills in [Skill 1] and [Skill 2], which align perfectly with the requirements of this role. I admire [Company Name]'s commitment to [Company Value/Mission], and I am eager to bring my expertise to help achieve [Company Goal].

Thank you for considering my application. I look forward to the possibility of discussing how my background, skills, and enthusiam make me a strong fit for [Company Name].

Sincerely,

[Your Name]
[Phone Number]
[Email]`
    },
    {
        title: 'Startup / Creative',
        desc: 'Show passion, personality, and culture fit.',
        icon: '🚀',
        content: `Hi [Hiring Manager Name or Team],

I've been following [Company Name] since [Event/Product Launch], and I was thrilled to see the opening for a [Job Title]. As a [Your Role] who loves [What you love about your work], I believe I can help [Company Name] solve [Specific Problem/Goal].

Why me?
1. I Build fast: At [Previous Role], I launched [Project] in just [Time].
2. I Solve problems: When [Issue] happened, I implemented [Solution].
3. I'm a fan: I use [Company Product] daily and have ideas on how to improve [Specific Feature].

I’m not just looking for a job—I’m looking to build something great with a team I respect. I’d love to chat about how I can help [Company Name] grow.

Best,

[Your Name]
[Portfolio Link]`
    },
    {
        title: 'Referral Based',
        desc: 'Leverage your network connection effectively.',
        icon: '🤝',
        content: `Subject: Application for [Job Title] - Referred by [Referrer Name]

Dear [Hiring Manager Name],

I am writing to apply for the [Job Title] position. My former colleague, [Referrer Name], suggested I reach out as he believes my background in [Your Field] and experience with [Key Skill] would be a great fit for your team at [Company Name].

During my time working with [Referrer Name] at [Previous Company], I [Achievement/Project]. Since then, I have expanded my skills in [New Skill], which I understand is a priority for this role.

I would appreciate the opportunity to discuss how my experience and drive can contribute to the continued success of [Company Name].

Best regards,

[Your Name]`
    }
];

const FOLLOW_UP_TEMPLATES = [
    {
        title: 'Post-Interview Thank You',
        desc: 'Send explicitly within 24 hours of the interview.',
        icon: '📧',
        content: `Subject: Thank you for the interview - [Your Name]

Dear [Interviewer Name],

Thank you so much for taking the time to speak with me today about the [Job Title] position. I enjoyed learning more about [Company Name] and was particularly impressed by [Something specific discussed].

Our conversation confirmed my interest in this role and my belief that my experience in [Key Skill] would allow me to contribute effectively to your team.

I look forward to hearing from you regarding the next steps.

Best regards,

[Your Name]`
    },
    {
        title: 'Status Check (1 Week)',
        desc: 'Polite nudge if you haven\'t heard back.',
        icon: '⏳',
        content: `Subject: Following up on my application for [Job Title]

Dear [Hiring Manager Name],

I hope you're having a great week.

I'm writing to follow up on my interview for the [Job Title] position on [Date]. I remain very interested in the opportunity and would love to know if there are any updates regarding the hiring process.

Please let me know if you need any additional information from me.

Best,

[Your Name]`
    },
    {
        title: 'Networking Connection',
        desc: 'Reach out to someone for advice or referral.',
        icon: '🤝',
        content: `Subject: Connection request - [Your Name]

Hi [Name],

I've been following your work at [Company] and noticed [Recent Project/Post]. As a fellow [Role/Field], I'd love to connect and learn briefy about your experience with [Topic].

No pressure to reply immediately, but I'd appreciate the connection!

Best,
[Your Name]`
    },
    {
        title: 'Accepting Job Offer',
        desc: 'Formal acceptance of an offer.',
        icon: '✅',
        content: `Subject: Job Offer Acceptance - [Job Title] - [Your Name]

Dear [Hiring Manager],

I am writing to formally accept your offer for the position of [Job Title] at [Company Name]. I am excited to join the team and look forward to starting on [Start Date].

As discussed, I will [Mention any next steps like signing docs].

Thank you again for this opportunity.

Sincerely,

[Your Name]`
    },
    {
        title: 'Declining Job Offer',
        desc: 'Polite refusal to keep bridges intact.',
        icon: '🚫',
        content: `Subject: Job Offer - [your Name]

Dear [Hiring Manager],

Thank you very much for offering me the [Job Title] position. I greatly appreciate the time you took to interview me.

After careful consideration, I have decided to [Accept another offer / Stay at current role] that aligns slightly better with my current career goals. This was a difficult decision as I was very impressed with the team at [Company Name].

I hope we can stay in touch in the future.

Best regards,

[Your Name]`
    }
];

const CVAnalyzer = () => {
    const [activeSubTab, setActiveSubTab] = useState('content');
    const [cvText, setCvText] = useState('');
    const [analysis, setAnalysis] = useState(null);
    const [selectedTemplate, setSelectedTemplate] = useState(null);
    const [showPaymentModal, setShowPaymentModal] = useState(false);
    const [isPremiumUnlocked, setIsPremiumUnlocked] = useState(false);

    const analyzeCV = () => {
        // Mock analysis logic
        const positives = [];
        const negatives = [];

        if (cvText.length > 500) positives.push("Good length, shows detail.");
        else negatives.push("CV is too short. Add more detail.");

        if (cvText.toLowerCase().includes("react")) positives.push("React skill detected (High Demand).");
        else negatives.push("Missing popular keywords like 'React'.");

        if (cvText.toLowerCase().includes("team")) positives.push("Mentions teamwork.");

        if (negatives.length === 0) negatives.push("Consider adding more specific metrics.");

        setAnalysis({ positives, negatives });
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', maxWidth: '800px', margin: '0 auto', width: '100%' }}>

            {/* Sub-navigation for CV Tools */}
            <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem' }}>
                <button
                    onClick={() => setActiveSubTab('content')}
                    style={{
                        padding: '0.8rem 2rem',
                        borderRadius: '30px',
                        border: 'none',
                        background: activeSubTab === 'content' ? 'rgba(255,255,255,0.2)' : 'transparent',
                        color: 'white',
                        cursor: 'pointer',
                        fontWeight: 'bold',
                        transition: 'background 0.3s'
                    }}
                >
                    Content Analyzer
                </button>
                <button
                    onClick={() => setActiveSubTab('ats')}
                    style={{
                        padding: '0.8rem 2rem',
                        borderRadius: '30px',
                        border: 'none',
                        background: activeSubTab === 'ats' ? 'rgba(255,255,255,0.2)' : 'transparent',
                        color: 'white',
                        cursor: 'pointer',
                        fontWeight: 'bold',
                        transition: 'background 0.3s'
                    }}
                >
                    ATS Checker
                </button>
                <button
                    onClick={() => setActiveSubTab('templates')}
                    style={{
                        padding: '0.8rem 2rem',
                        borderRadius: '30px',
                        border: 'none',
                        background: activeSubTab === 'templates' ? 'rgba(255,255,255,0.2)' : 'transparent',
                        color: 'white',
                        cursor: 'pointer',
                        fontWeight: 'bold',
                        transition: 'background 0.3s'
                    }}
                >
                    Templates
                </button>
            </div>

            {activeSubTab === 'content' && (
                <>
                    <GlassCard>
                        <h2>CV Content Analyzer</h2>
                        <p>Paste your CV text below to get instant feedback on keywords and structure.</p>
                        <textarea
                            rows={10}
                            value={cvText}
                            onChange={(e) => setCvText(e.target.value)}
                            placeholder="Paste CV content here..."
                            style={{
                                width: '100%',
                                padding: '1rem',
                                borderRadius: '12px',
                                background: 'rgba(0,0,0,0.2)',
                                border: '1px solid rgba(255,255,255,0.1)',
                                color: 'white',
                                marginTop: '1rem',
                                marginBottom: '1rem',
                                resize: 'vertical'
                            }}
                        />

                        {/* File Upload Section */}
                        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '1rem' }}>
                            <input
                                type="file"
                                accept=".pdf, .txt"
                                id="cv-file-upload"
                                style={{ display: 'none' }}
                                onChange={async (e) => {
                                    const file = e.target.files[0];
                                    if (!file) return;

                                    if (file.type === 'application/pdf') {
                                        try {
                                            // Dynamic Import for PDF.js to avoid SSR/Build issues if possible, or just standard import usage
                                            // Using a simple logic here assuming pdfjs-dist is available
                                            alert("Processing PDF... Please wait.");

                                            // Note: In a real Vite app, we'd import this at top. 
                                            // For now, we inject the logic.
                                            const pdfjsLib = await import('pdfjs-dist');

                                            // Worker Setup
                                            pdfjsLib.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${pdfjsLib.version}/build/pdf.worker.min.js`;

                                            const arrayBuffer = await file.arrayBuffer();
                                            const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;

                                            let fullText = '';
                                            for (let i = 1; i <= pdf.numPages; i++) {
                                                const page = await pdf.getPage(i);
                                                const textContent = await page.getTextContent();
                                                const pageText = textContent.items
                                                    .map((item: any) => 'str' in item ? item.str : '')
                                                    .join(' ');
                                                fullText += pageText + '\n';
                                            }

                                            setCvText(fullText);
                                        } catch (err) {
                                            console.error(err);
                                            alert("Error parsing PDF. Please copy-paste text instead.");
                                        }
                                    } else {
                                        // Text File
                                        const reader = new FileReader();
                                        reader.onload = (ev) => {
                                            if (ev.target?.result) {
                                                setCvText(ev.target.result as string);
                                            }
                                        };
                                        reader.readAsText(file);
                                    }
                                }}
                            />
                            <label
                                htmlFor="cv-file-upload"
                                className="btn-primary"
                                style={{
                                    cursor: 'pointer',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '8px',
                                    background: 'rgba(255,255,255,0.1)',
                                    border: '1px solid rgba(255,255,255,0.2)'
                                }}
                            >
                                📂 Upload PDF / TXT
                            </label>
                            <span style={{ opacity: 0.6, fontSize: '0.9rem' }}>or paste text above</span>
                        </div>

                        <p style={{ fontSize: '0.8rem', opacity: 0.5, marginTop: '-0.5rem', marginBottom: '1rem' }}>
                            * Note: PDF parsing is client-side. formatting may vary.
                        </p>
                        <button className="btn-primary" onClick={analyzeCV}>Analyze Text</button>
                    </GlassCard>

                    {analysis && (
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                            <GlassCard>
                                <h3 style={{ color: '#4ade80' }}>Positive Aspects</h3>
                                <ul style={{ paddingLeft: '1.2rem' }}>
                                    {analysis.positives.map((item, index) => (
                                        <li key={index} style={{ marginBottom: '0.5rem' }}>{item}</li>
                                    ))}
                                </ul>
                            </GlassCard>
                            <GlassCard>
                                <h3 style={{ color: '#f87171' }}>Areas for Improvement</h3>
                                <ul style={{ paddingLeft: '1.2rem' }}>
                                    {analysis.negatives.map((item, index) => (
                                        <li key={index} style={{ marginBottom: '0.5rem' }}>{item}</li>
                                    ))}
                                </ul>
                            </GlassCard>
                        </div>
                    )}
                </>
            )}

            {activeSubTab === 'ats' && (
                <ATSChecker />
            )}

            {activeSubTab === 'templates' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>

                    {/* Hero Intro */}
                    <div style={{ textAlign: 'center', marginBottom: '1rem', padding: '2rem', background: 'rgba(255,255,255,0.02)', borderRadius: '16px' }}>
                        <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem', background: 'linear-gradient(to right, #60a5fa, #c084fc)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                            Pick a Template to Get Hired Fast
                        </h2>
                        <p style={{ opacity: 0.8, maxWidth: '600px', margin: '0 auto 2rem auto', lineHeight: '1.6' }}>
                            Our <strong>International Standard</strong> templates are designed to beat ATS bots and impress recruiters.
                            Proven to increase interview chances by 3x.
                        </p>
                        <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', flexWrap: 'wrap', opacity: 0.9 }}>
                            <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>✨ ATS Optimized</span>
                            <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>🚀 Expert Approved</span>
                            <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>📋 Professional Format</span>
                        </div>
                    </div>




                    {/* Helper to render grids */}
                    {(() => {
                        const renderTemplateGrid = (title: string, templates: Template[], accentColor: string, freeCount = 1) => (
                            <div>
                                <h3 style={{ marginBottom: '1rem', borderLeft: `4px solid ${accentColor}`, paddingLeft: '1rem', fontSize: '1.5rem' }}>{title}</h3>
                                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
                                    {templates.map((originalTemplate, i) => {
                                        // Determine Premium Status (First 'freeCount' are free)
                                        const isPremium = i >= freeCount;
                                        const isLocked = isPremium && !isPremiumUnlocked;
                                        const t = { ...originalTemplate, isPremium };

                                        return (
                                            <GlassCard key={i} style={{
                                                cursor: 'pointer',
                                                transition: 'transform 0.2s',
                                                padding: '2rem',
                                                textAlign: 'center',
                                                display: 'flex', flexDirection: 'column', alignItems: 'center',
                                                position: 'relative',
                                                opacity: isLocked ? 0.8 : 1
                                            }}
                                                onClick={() => {
                                                    if (isLocked) {
                                                        setShowPaymentModal(true);
                                                    } else {
                                                        setSelectedTemplate(t);
                                                    }
                                                }}
                                                onMouseOver={e => e.currentTarget.style.transform = 'translateY(-5px)'}
                                                onMouseOut={e => e.currentTarget.style.transform = 'translateY(0)'}
                                            >
                                                {/* Premium Badge */}
                                                {isLocked && (
                                                    <div style={{
                                                        position: 'absolute', top: '10px', right: '10px',
                                                        background: '#f43f5e', color: 'white', padding: '4px 8px',
                                                        borderRadius: '12px', fontSize: '0.7rem', fontWeight: 'bold',
                                                        display: 'flex', alignItems: 'center', gap: '4px'
                                                    }}>
                                                        🔒 PRO
                                                    </div>
                                                )}

                                                {/* Visual Thumbnail (Only for Resumes usually, but use fallback for others) */}
                                                {title.includes('Resume') ? (
                                                    <ResumeThumbnail type={t.type || 'modern'} color={t.themeColor} />
                                                ) : (
                                                    <div style={{ fontSize: '3rem', marginBottom: '1rem', background: 'rgba(255,255,255,0.1)', padding: '1rem', borderRadius: '50%' }}>{t.icon}</div>
                                                )}

                                                <h3>{t.title}</h3>
                                                <p style={{ opacity: 0.7, marginBottom: '1.5rem', minHeight: '40px' }}>{t.desc}</p>
                                                <button
                                                    className={isLocked ? "" : "btn-primary"}
                                                    style={isLocked ? {
                                                        width: '100%', padding: '0.8rem', border: '1px solid rgba(255,255,255,0.2)',
                                                        background: 'rgba(0,0,0,0.3)', color: 'white', borderRadius: '8px', cursor: 'pointer'
                                                    } : { width: '100%' }}
                                                >
                                                    {isLocked ? 'Unlock ($3)' : 'View & Copy'}
                                                </button>
                                            </GlassCard>
                                        );
                                    })}
                                </div>
                            </div>
                        );

                        return (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '4rem' }}>
                                {renderTemplateGrid('Resume Templates', RESUME_TEMPLATES, '#4ade80', 2)}
                                {renderTemplateGrid('Cover Letter Templates', COVER_LETTER_TEMPLATES as Template[], '#f472b6', 1)}
                                {renderTemplateGrid('Follow-Up Email Templates', FOLLOW_UP_TEMPLATES as Template[], '#60a5fa', 1)}
                            </div>
                        );
                    })()}


                    {/* Payment Modal */}
                    {showPaymentModal && (
                        <div style={{
                            position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
                            background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(5px)',
                            display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1100
                        }} onClick={() => setShowPaymentModal(false)}>
                            <div onClick={e => e.stopPropagation()} style={{ width: '90%', maxWidth: '400px' }}>
                                <GlassCard style={{ padding: '2rem', textAlign: 'center' }}>
                                    <div style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>💎</div>
                                    <h2 style={{ marginBottom: '0.5rem' }}>Unlock Premium Templates</h2>

                                    {/* Discount Badge */}
                                    <div style={{ marginBottom: '1.5rem', background: 'rgba(244, 63, 94, 0.2)', padding: '0.5rem 1rem', borderRadius: '20px', border: '1px solid #f43f5e', color: '#fca5a5', display: 'inline-block', fontSize: '0.9rem', fontWeight: "bold" }}>
                                        🔥 Limited Time Offer: 50% OFF
                                    </div>

                                    <p style={{ marginBottom: '1.5rem', opacity: 0.8, fontSize: '0.9rem' }}>
                                        Get unlimited access to all 20+ professional Resume, CV, and Cover Letter templates for a one-time fee.
                                    </p>

                                    {/* Price Anchor */}
                                    <div style={{ marginBottom: '2rem', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                                        <span style={{ textDecoration: 'line-through', color: '#f87171', fontSize: '3.5rem', fontWeight: 'bold', opacity: 1 }}>₹500</span>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                            <span style={{ fontSize: '1.8rem', fontWeight: 'bold', color: '#4ade80' }}>Now only ₹250</span>
                                            <span style={{ background: '#4ade80', color: 'black', padding: '2px 8px', borderRadius: '12px', fontSize: '0.8rem', fontWeight: 'bold' }}>SAVE 50%</span>
                                        </div>
                                    </div>

                                    <PaymentButton
                                            amount={999}
                                            productDescription="Premium Resume Templates"
                                            onSuccess={() => {
                                                setIsPremiumUnlocked(true);
                                                setShowPaymentModal(false);
                                                alert("Premium Features Unlocked! Enjoy.");
                                            }}
                                            customText="Unlock Premium Templates"
                                            customStyle={{}}
                                    />
                                    <button
                                        onClick={() => setShowPaymentModal(false)}
                                        style={{ display: 'block', margin: '1rem auto 0', background: 'transparent', border: 'none', color: 'white', textDecoration: 'underline', cursor: 'pointer' }}
                                    >
                                        No thanks, I'll use free templates
                                    </button>
                                </GlassCard>
                            </div>
                        </div>
                    )}

                    {/* Template Preview Modal */}
                    {selectedTemplate && (
                        <div style={{
                            position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
                            background: 'rgba(0,0,0,0.9)', backdropFilter: 'blur(8px)',
                            display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1100
                        }} onClick={() => setSelectedTemplate(null)}>
                            <div onClick={e => e.stopPropagation()} style={{ width: '95%', maxWidth: '900px', height: '85vh', display: 'flex' }}>
                                <GlassCard style={{ padding: '0', display: 'flex', width: '100%', height: '100%', overflow: 'hidden', flexDirection: 'row' }}>

                                    {/* Left: Visual Preview */}
                                    <div style={{ width: '40%', background: '#0f172a', padding: '2rem', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', borderRight: '1px solid rgba(255,255,255,0.1)' }}>
                                        <h3 style={{ marginBottom: '1rem', color: selectedTemplate.themeColor || 'white' }}>{selectedTemplate.title}</h3>
                                        <div style={{ transform: 'scale(1.5)', transformOrigin: 'center' }}>
                                            {selectedTemplate.type ? (
                                                <ResumeThumbnail type={selectedTemplate.type} color={selectedTemplate.themeColor} />
                                            ) : (
                                                <div style={{ fontSize: '5rem', background: 'rgba(255,255,255,0.1)', borderRadius: '50%', padding: '1rem' }}>{selectedTemplate.icon}</div>
                                            )}
                                        </div>
                                        <p style={{ marginTop: '3rem', textAlign: 'center', opacity: 0.6, fontSize: '0.9rem' }}>
                                            {selectedTemplate.desc}
                                        </p>
                                    </div>

                                    {/* Right: Copyable Text */}
                                    <div style={{ width: '60%', padding: '2rem', display: 'flex', flexDirection: 'column', background: 'rgba(0,0,0,0.2)' }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                                            <h3>Structure & Content</h3>
                                            <button
                                                onClick={() => setSelectedTemplate(null)}
                                                style={{ background: 'transparent', border: 'none', color: 'white', fontSize: '1.5rem', cursor: 'pointer' }}
                                            >
                                                ×
                                            </button>
                                        </div>
                                        <div style={{ flex: 1, background: '#1e293b', padding: '1.5rem', borderRadius: '8px', fontFamily: 'monospace', whiteSpace: 'pre-wrap', lineHeight: '1.5', overflowY: 'auto', border: '1px solid rgba(255,255,255,0.1)' }}>
                                            {selectedTemplate.content}
                                        </div>
                                        <button
                                            className="btn-primary"
                                            style={{ width: '100%', padding: '1rem', marginTop: '1rem' }}
                                            onClick={() => {
                                                navigator.clipboard.writeText(selectedTemplate.content);
                                                alert('Template copied to clipboard!');
                                            }}
                                        >
                                            Copy to Clipboard
                                        </button>
                                    </div>

                                </GlassCard>
                            </div>
                        </div>
                    )}
                    <div>
                        <h3 style={{ marginBottom: '1rem', borderLeft: '4px solid #f472b6', paddingLeft: '1rem', fontSize: '1.5rem' }}>Cover Letter Templates</h3>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
                            {COVER_LETTER_TEMPLATES.map((t, i) => (
                                <GlassCard key={i} style={{
                                    cursor: 'pointer',
                                    transition: 'transform 0.2s',
                                    padding: '2rem',
                                    textAlign: 'center',
                                    display: 'flex', flexDirection: 'column', alignItems: 'center'
                                }}
                                    onClick={() => setSelectedTemplate(t)}
                                    onMouseOver={e => e.currentTarget.style.transform = 'scale(1.05)'}
                                    onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'}
                                >
                                    <div style={{ fontSize: '3rem', marginBottom: '1rem', background: 'rgba(255,255,255,0.1)', padding: '1rem', borderRadius: '50%' }}>{t.icon}</div>
                                    <h3>{t.title}</h3>
                                    <p style={{ opacity: 0.7, marginBottom: '1.5rem', minHeight: '40px' }}>{t.desc}</p>
                                    <button className="btn-primary" style={{ width: '100%' }}>
                                        View & Copy
                                    </button>
                                </GlassCard>
                            ))}
                        </div>
                    </div>

                    {/* Template Preview Modal */}
                    {selectedTemplate && (
                        <div style={{
                            position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
                            background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(5px)',
                            display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000
                        }} onClick={() => setSelectedTemplate(null)}>
                            <div onClick={e => e.stopPropagation()} style={{ width: '90%', maxWidth: '700px' }}>
                                <GlassCard style={{ padding: '2rem', maxHeight: '80vh', overflowY: 'auto' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                                        <h2 style={{ margin: 0 }}>{selectedTemplate.title}</h2>
                                        <button
                                            onClick={() => setSelectedTemplate(null)}
                                            style={{ background: 'transparent', border: 'none', color: 'white', fontSize: '1.5rem', cursor: 'pointer' }}
                                        >
                                            ×
                                        </button>
                                    </div>
                                    <div style={{ background: '#1e293b', padding: '1.5rem', borderRadius: '8px', fontFamily: 'monospace', whiteSpace: 'pre-wrap', lineHeight: '1.5', marginBottom: '1.5rem', border: '1px solid rgba(255,255,255,0.1)' }}>
                                        {selectedTemplate.content}
                                    </div>
                                    <button
                                        className="btn-primary"
                                        style={{ width: '100%', padding: '1rem' }}
                                        onClick={() => {
                                            navigator.clipboard.writeText(selectedTemplate.content);
                                            alert('Template copied to clipboard!');
                                        }}
                                    >
                                        Copy to Clipboard
                                    </button>
                                </GlassCard>
                            </div>
                        </div>
                    )}

                </div>
            )}

            {/* Sponsored Ad Banner - Visible on all tabs */}
            <div onClick={() => window.open('https://amzn.to/4qxvvBB', '_blank')} style={{
                marginTop: 'auto', // Push to bottom if container has height
                padding: '1rem',
                background: 'linear-gradient(90deg, #111827, #1f2937)',
                border: '1px solid #374151',
                borderRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '1rem',
                cursor: 'pointer',
                marginBottom: '1rem'
            }}>
                <span>💡</span>
                <span style={{ color: '#fbbf24', textDecoration: 'underline' }}>Recommended: Top Rated Interview Prep & Career Gear on Amazon</span>
                <span style={{ background: '#fbbf24', color: 'black', padding: '2px 6px', borderRadius: '4px', fontSize: '0.7rem', fontWeight: 'bold' }}>Ad</span>
            </div>
        </div>
    );
};

export default CVAnalyzer;
