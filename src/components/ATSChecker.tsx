import React, { useState } from 'react';
import GlassCard from './GlassCard';

const ATSChecker = () => {
    const [score, setScore] = useState(null);
    const [loading, setLoading] = useState(false);
    const [fileName, setFileName] = useState('');

    const handleFileUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        setFileName(file.name);
        setLoading(true);
        setScore(null);

        try {
            let fullText = '';

            if (file.type === 'application/pdf') {
                const pdfjsLib = await import('pdfjs-dist');
                pdfjsLib.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${pdfjsLib.version}/build/pdf.worker.min.js`;

                const arrayBuffer = await file.arrayBuffer();
                const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;

                for (let i = 1; i <= pdf.numPages; i++) {
                    const page = await pdf.getPage(i);
                    const textContent = await page.getTextContent();
                    fullText += textContent.items
                        .map((item: any) => 'str' in item ? item.str : '')
                        .join(' ');
                }
            } else {
                // Text Fallback
                fullText = await file.text();
            }

            // Enhanced Analysis (Mini-OpenCATS style logic)
            let calculatedScore = 0;
            const lowerText = fullText.toLowerCase();
            const checks = {
                contact: false,
                sections: [],
                keywords: 0,
                length: false
            };

            // 1. Contact Information Regex
            const emailRegex = /[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}/;
            const phoneRegex = /(\+\d{1,3}[- ]?)?\d{10}/;
            if (emailRegex.test(fullText) || phoneRegex.test(fullText)) {
                calculatedScore += 25;
                checks.contact = true;
            }

            // 2. Section Headers Detection (Common ATS headers)
            const requiredSections = ['education', 'experience', 'skills', 'projects', 'summary', 'profile', 'work history'];
            requiredSections.forEach(sec => {
                if (lowerText.includes(sec)) {
                    checks.sections.push(sec);
                }
            });
            // Score based on sections found (Max 40 pts)
            const sectionScore = Math.min(checks.sections.length * 10, 40);
            calculatedScore += sectionScore;

            // 3. Keyword Density / Content Length
            if (fullText.length > 800) {
                calculatedScore += 15;
                checks.length = true;
            }

            // 4. Action Verbs / Professional Keywords (Bonus)
            const actionVerbs = ['developed', 'led', 'managed', 'created', 'designed', 'implemented', 'achieved', 'improved'];
            let foundVerbs = 0;
            actionVerbs.forEach(verb => {
                if (lowerText.includes(verb)) foundVerbs++;
            });
            if (foundVerbs > 3) calculatedScore += 20;

            // Normalize Score
            calculatedScore = Math.min(calculatedScore, 100);

            // Penalty for emptiness
            if (fullText.length < 100) calculatedScore = 0;

            setScore(calculatedScore);

        } catch (err) {
            console.error(err);
            alert("Error parsing file. Please ensure it is a valid text-based PDF.");
            setScore(0);
        } finally {
            setLoading(false);
        }
    };

    return (
        <GlassCard style={{ maxWidth: '600px', margin: '0 auto', textAlign: 'center' }}>
            <h2>ATS Compatibility Checker</h2>
            <p>Upload your resume to see how well it parses.</p>

            <div style={{
                border: '2px dashed rgba(255,255,255,0.2)',
                padding: '3rem',
                borderRadius: '12px',
                marginBottom: '2rem',
                position: 'relative'
            }}>
                {loading ? (
                    <div className="spinner" style={{ fontSize: '1.5rem', color: '#60a5fa' }}>Scanning Resume...</div>
                ) : (
                    <>
                        <input
                            type="file"
                            accept=".pdf,.txt"
                            onChange={handleFileUpload}
                            style={{
                                position: 'absolute',
                                top: 0, left: 0, width: '100%', height: '100%',
                                opacity: 0, cursor: 'pointer'
                            }}
                        />
                        <div style={{ pointerEvents: 'none' }}>
                            <p style={{ marginBottom: '1rem', fontSize: '3rem' }}>📄</p>
                            <p className="btn-primary" style={{ display: 'inline-block' }}>
                                {fileName ? `Selected: ${fileName}` : "Click to Upload Resume"}
                            </p>
                            <p style={{ marginTop: '0.5rem', opacity: 0.6, fontSize: '0.9rem' }}>Supports PDF & TXT</p>
                        </div>
                    </>
                )}
            </div>

            {score !== null && !loading && (
                <div style={{ marginTop: '2rem' }}>
                    <div style={{
                        width: '150px',
                        height: '150px',
                        borderRadius: '50%',
                        border: `8px solid ${score > 75 ? '#4ade80' : (score > 40 ? '#facc15' : '#f87171')}`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '3rem',
                        fontWeight: 'bold',
                        margin: '0 auto',
                        boxShadow: `0 0 20px ${score > 75 ? 'rgba(74, 222, 128, 0.3)' : 'rgba(0,0,0,0)'}`
                    }}>
                        {score}%
                    </div>
                    <p style={{ marginTop: '1rem', fontSize: '1.2rem', fontWeight: 'bold' }}>
                        {score > 75 ? "Excellent! High ATS Compatibility." :
                            score > 40 ? "Good, but could be clearer." :
                                "Low Readability. Avoid columns/tables."}
                    </p>
                    {score < 50 && (
                        <p style={{ fontSize: '0.9rem', color: '#f87171', marginTop: '0.5rem' }}>
                            Warning: Very little text detected. If this is an image-based PDF, ATS cannot read it.
                        </p>
                    )}
                </div>
            )}
        </GlassCard>
    );
};

export default ATSChecker;
