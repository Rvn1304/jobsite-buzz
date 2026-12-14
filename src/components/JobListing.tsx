import React, { useEffect, useState } from 'react';
import { jobService, Job } from '@/services/jobService';
import JobCard from './JobCard';

const JobListing = () => {
    const [jobs, setJobs] = useState<Job[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadJobs = async () => {
            try {
                const fetchedJobs = await jobService.getAllJobs();
                setJobs(fetchedJobs);
            } catch (error) {
                console.error("Failed to load jobs:", error);
            } finally {
                setLoading(false);
            }
        };

        loadJobs();
    }, []);

    return (
        <section className="py-20 relative bg-background/50">
            {/* Background decoration */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent pointer-events-none" />

            <div className="container mx-auto px-4 relative z-10">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4 text-slate-900 dark:text-foreground">
                        Latest <span className="text-primary">Opportunities</span>
                    </h2>
                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                        Explore the latest openings from top companies. Find role that fits your career aspirations.
                    </p>
                </div>

                {loading ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {[...Array(6)].map((_, i) => (
                            <div key={i} className="h-64 bg-slate-100 dark:bg-slate-800 rounded-xl animate-pulse" />
                        ))}
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {jobs.map((job) => (
                            <JobCard key={job.id} job={job} />
                        ))}
                    </div>
                )}

                <div className="mt-12 text-center">
                    <button className="text-primary hover:text-primary/80 font-medium transition-colors">
                        View All Jobs →
                    </button>
                </div>
            </div>
        </section>
    );
};

export default JobListing;
