import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";

export interface JobApplication {
    id: string;
    job_id: string;
    status: 'applied' | 'interviewing' | 'offer' | 'rejected';
    created_at: string;
    job: {
        title: string;
        company_name: string;
        location: string;
    };
}

export const useApplications = () => {
    const [applications, setApplications] = useState<JobApplication[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchApplications();
    }, []);

    const fetchApplications = async () => {
        try {
            const { data: { user } } = await supabase.auth.getUser();
            if (!user) return;

            const { data, error } = await supabase
                .from('job_applications')
                .select(`
                    id,
                    job_id,
                    status,
                    created_at,
                    job:jobs (
                        title,
                        company_name,
                        address_locality
                    )
                `)
                .eq('user_id', user.id)
                .order('created_at', { ascending: false });

            if (error) throw error;

            const formattedApps = (data as any[]).map(item => ({
                id: item.id,
                job_id: item.job_id,
                status: item.status,
                created_at: item.created_at,
                job: {
                    title: item.job.title,
                    company_name: item.job.company_name,
                    location: item.job.address_locality || 'Remote'
                }
            }));

            setApplications(formattedApps);
        } catch (error) {
            console.error("Error fetching applications:", error);
        } finally {
            setLoading(false);
        }
    };

    const applyToJob = async (jobId: string, coverLetter?: string, resumeUrl?: string) => {
        try {
            const { data: { user } } = await supabase.auth.getUser();
            if (!user) throw new Error("User not authenticated");

            const { error } = await supabase
                .from('job_applications')
                .insert({
                    user_id: user.id,
                    job_id: jobId,
                    cover_letter: coverLetter,
                    resume_url: resumeUrl,
                    status: 'applied'
                });

            if (error) {
                if (error.code === '23505') { // Unique violation
                    throw new Error("You have already applied to this job.");
                }
                throw error;
            }

            await fetchApplications();
            return { success: true };
        } catch (error: any) {
            console.error("Error applying to job:", error);
            return { success: false, error: error.message };
        }
    };

    const hasApplied = (jobId: string) => {
        return applications.some(app => app.job_id === jobId);
    };

    return { applications, loading, applyToJob, hasApplied, refetch: fetchApplications };
};
