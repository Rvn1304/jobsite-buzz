import React, { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import GlassCard from './GlassCard';
import JobShare from './JobShare';
import { Helmet } from 'react-helmet-async';

interface JobData {
    id: string;
    title: string;
    company: string;
    location: string;
    salary: string;
    type: string;
    description?: string;
    tags?: string[];
    apply_url?: string;
    link?: string;
    logo?: string;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    createdAt?: any;
}

interface JobPageProps {
    jobId: string;
    onBack: () => void;
}

const JobPage = ({ jobId, onBack }: JobPageProps) => {
    const [job, setJob] = useState<JobData | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchJob = async () => {
            if (!jobId) return;
            try {
                const { data, error } = await supabase
                    .from('jobs')
                    .select('*')
                    .eq('id', jobId)
                    .single();

                if (data) {
                    const jobData = data as unknown as JobData; // explicit cast as schema might be loose
                    setJob(jobData);
                    injectSchema(jobData);
                } else if (error) {
                    console.error("Error fetching job:", error);
                }
            } catch (error) {
                console.error("Error fetching job:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchJob();

        // Cleanup schema on unmount
        return () => {
            const existingScript = document.getElementById('job-schema');
            if (existingScript) existingScript.remove();
        };
    }, [jobId]);

    const injectSchema = (jobData: JobData) => {
        // JobPosting Schema Injection
        const schema = {
            "@context": "https://schema.org/",
            "@type": "JobPosting",
            "title": jobData.title,
            "description": jobData.description || `Job opportunity for ${jobData.title} at ${jobData.company}`,
            "datePosted": jobData.createdAt ? new Date(jobData.createdAt).toISOString() : new Date().toISOString(),
            "validThrough": new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(), // 30 days from now
            "employmentType": jobData.type === 'Remote' ? 'FULL_TIME' : jobData.type.toUpperCase().replace('-', '_'),
            "hiringOrganization": {
                "@type": "Organization",
                "name": jobData.company,
                "sameAs": "https://jobsite.buzz",
                "logo": "https://jobsite.buzz/logo.png"
            },
            "jobLocation": {
                "@type": "Place",
                "address": {
                    "@type": "PostalAddress",
                    "addressLocality": jobData.location.split(',')[0].trim(),
                    "addressRegion": jobData.location.split(',')[1]?.trim() || "India",
                    "addressCountry": "IN"
                }
            },
            "baseSalary": {
                "@type": "MonetaryAmount",
                "currency": "INR",
                "value": {
                    "@type": "QuantitativeValue",
                    "value": jobData.salary,
                    "unitText": "MONTH"
                }
            }
        };

        const script = document.createElement('script');
        script.id = 'job-schema';
        script.type = 'application/ld+json';
        script.text = JSON.stringify(schema);
        document.head.appendChild(script);
    };

    if (loading) return <div style={{ textAlign: 'center', padding: '5rem', color: 'white' }}>🔍 Loading specialized job profile...</div>;
    if (!job) return <div style={{ textAlign: 'center', padding: '5rem', color: 'white' }}>❌ Job not found in Firestore.</div>;

    return (
        <div className="job-page-view" style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem 1rem' }}>
            <Helmet>
                <title>{`${job.title} – ${job.location} | jobsite.buzz`}</title>
                <meta property="og:title" content={`${job.title} – ${job.location} | jobsite.buzz`} />
                <meta property="og:description" content="Apply for this job on jobsite.buzz" />
                <meta property="og:url" content={window.location.href} />
                <meta property="og:type" content="website" />
            </Helmet>
            
            <button
                onClick={onBack}
                style={{ background: 'none', border: 'none', color: '#60a5fa', cursor: 'pointer', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
            >
                ← Back to Jobs
            </button>

            <div className="flex flex-col lg:flex-row gap-8 items-start">
                {/* Main Content Column */}
                <div className="flex-grow w-full lg:w-2/3">
                    <GlassCard style={{ padding: '3rem' }}>
                        <div style={{ marginBottom: '2.5rem' }}>
                            <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>{job.logo || '🏢'}</div>
                            <h1 style={{ fontSize: '2.5rem', margin: '0 0 0.5rem 0' }}>{job.title}</h1>
                            <p style={{ fontSize: '1.2rem', color: '#94a3b8' }}>{job.company} • {job.location}</p>

                            <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
                                <span style={{ background: 'rgba(74, 222, 128, 0.2)', color: '#4ade80', padding: '0.4rem 1rem', borderRadius: '20px', fontWeight: 'bold' }}>
                                    {job.salary}
                                </span>
                                <span style={{ background: 'rgba(99, 102, 241, 0.2)', color: '#818cf8', padding: '0.4rem 1rem', borderRadius: '20px' }}>
                                    {job.type}
                                </span>
                            </div>
                        </div>

                        <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '2rem' }}>
                            <h3 style={{ marginBottom: '1rem', color: '#fff' }}>About the Role</h3>
                            <p style={{ color: '#cbd5e1', lineHeight: '1.8', fontSize: '1.1rem' }}>
                                {job.description || "We are looking for a highly motivated individual to join our team. This role offers competitive compensation and a chance to work with cutting-edge technologies in a dynamic environment."}
                            </p>

                            <h3 style={{ marginTop: '2.5rem', marginBottom: '1rem', color: '#fff' }}>Requirements</h3>
                            <ul style={{ color: '#cbd5e1', lineHeight: '1.8' }}>
                                {job.tags?.map((tag, i) => (
                                    <li key={i}>{tag} skills and experience required.</li>
                                )) || <li>Relevant experience in the industry.</li>}
                                <li>Strong communication and analytical skills.</li>
                                <li>Ability to work in a collaborative team setting.</li>
                            </ul>
                        </div>
                    </GlassCard>
                    
                    {/* SEO Hint for Recruiters */}
                    <div style={{ marginTop: '2rem', padding: '1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '8px', fontSize: '0.8rem', color: '#64748b', textAlign: 'center' }}>
                        📢 Google Job SEO Active: JobPosting Schema Injected
                    </div>
                </div>

                {/* Sidebar Column */}
                <div className="w-full lg:w-1/3 lg:sticky lg:top-8">
                    <JobShare 
                        url={job.link || window.location.href} 
                        title={`Check out this ${job.title} at ${job.company}`}
                        applyUrl={job.apply_url || job.link}
                    />
                </div>
            </div>
        </div>
    );
};

export default JobPage;
