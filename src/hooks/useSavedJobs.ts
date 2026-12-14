import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";

// Define the shape of a saved job based on our join query
export interface SavedJob {
    id: string; // The saved_job record ID
    job_id: string;
    created_at: string;
    job: {
        id: string;
        title: string;
        company_name: string;
        location: string;
        employment_type: string;
        salary_max: number;
        salary_min: number;
        salary_currency: string;
        company_logo: string;
    };
}

export const useSavedJobs = () => {
    const [savedJobs, setSavedJobs] = useState<SavedJob[]>([]);
    const [loading, setLoading] = useState(true);

    // Set of job IDs for O(1) lookups
    const [savedJobIds, setSavedJobIds] = useState<Set<string>>(new Set());

    useEffect(() => {
        fetchSavedJobs();
    }, []);

    const fetchSavedJobs = async () => {
        try {
            const { data: { user } } = await supabase.auth.getUser();
            if (!user) return;

            const { data, error } = await supabase
                .from('saved_jobs')
                .select(`
                    id,
                    job_id,
                    created_at,
                    job:jobs (
                        id,
                        title,
                        company_name,
                        address_locality,
                        employment_type,
                        salary_max,
                        salary_min,
                        salary_currency,
                        company_logo
                    )
                `)
                .eq('user_id', user.id);

            if (error) throw error;

            // Transform data to match our interface (mapping database fields to what UI expects)
            const formattedJobs = (data as any[]).map(item => ({
                id: item.id,
                job_id: item.job_id,
                created_at: item.created_at,
                job: {
                    id: item.job.id,
                    title: item.job.title,
                    company_name: item.job.company_name,
                    location: item.job.address_locality,
                    employment_type: item.job.employment_type,
                    salary_max: item.job.salary_max,
                    salary_min: item.job.salary_min,
                    salary_currency: item.job.salary_currency,
                    company_logo: item.job.company_logo
                }
            }));

            setSavedJobs(formattedJobs);
            setSavedJobIds(new Set(formattedJobs.map((j: { job_id: string; }) => j.job_id)));
        } catch (error) {
            console.error("Error fetching saved jobs:", error);
        } finally {
            setLoading(false);
        }
    };

    const saveJob = async (jobId: string) => {
        try {
            const { data: { user } } = await supabase.auth.getUser();
            if (!user) throw new Error("User not authenticated");

            // Optimistic update
            const newSet = new Set(savedJobIds);
            newSet.add(jobId);
            setSavedJobIds(newSet);

            const { error } = await supabase
                .from('saved_jobs')
                .insert({
                    user_id: user.id,
                    job_id: jobId
                });

            if (error) {
                // Revert if failed
                newSet.delete(jobId);
                setSavedJobIds(new Set(newSet));
                throw error;
            }

            // Refresh list to get full data
            fetchSavedJobs();
            return true;
        } catch (error) {
            console.error("Error saving job:", error);
            return false;
        }
    };

    const unsaveJob = async (jobId: string) => {
        try {
            const { data: { user } } = await supabase.auth.getUser();
            if (!user) throw new Error("User not authenticated");

            // Optimistic update
            const newSet = new Set(savedJobIds);
            newSet.delete(jobId);
            setSavedJobIds(newSet);

            const { error } = await supabase
                .from('saved_jobs')
                .delete()
                .eq('user_id', user.id)
                .eq('job_id', jobId);

            if (error) {
                newSet.add(jobId);
                setSavedJobIds(new Set(newSet));
                throw error;
            }

            // Refresh list
            fetchSavedJobs();
            return true;
        } catch (error) {
            console.error("Error unsaving job:", error);
            return false;
        }
    };

    const isSaved = (jobId: string) => savedJobIds.has(jobId);

    return { savedJobs, loading, saveJob, unsaveJob, isSaved, refetch: fetchSavedJobs };
};
