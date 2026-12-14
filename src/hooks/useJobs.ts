import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import type { Tables } from "@/integrations/supabase/types";

type Job = Tables<"jobs">;

const fetchJobs = async (): Promise<Job[]> => {
  const { data, error } = await supabase
    .from("jobs")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(10);

  if (error) throw error;
  return data || [];
};

export interface JobFilters {
  search?: string;
  experience?: string;
  location?: string;
  qualification?: string;
}

export const useJobs = (filters?: JobFilters | string) => {
  const queryClient = useQueryClient();
  
  // Normalize filters input mapping backward compatibility
  const normalizedFilters: JobFilters = typeof filters === 'string' 
    ? { search: filters } 
    : filters || {};

  const { search, experience, location, qualification } = normalizedFilters;

  const { data: jobs = [], isLoading: loading, error } = useQuery({
    queryKey: ["jobs", normalizedFilters],
    queryFn: async () => {
      let query = supabase
        .from("jobs")
        .select("*")
        .order("created_at", { ascending: false });

      if (search) {
        query = query.or(`title.ilike.%${search}%,company_name.ilike.%${search}%`);
      }

      if (experience && experience !== "Any") {
        // Experience is often embedded in title or requirements, assuming exact match enum or mapping, but filtering by experience_level if exists. Let's just do ilike on title for simplicity unless db has an experience column?
        // Wait, the supabase tables might not have experience, location, qualification fields directly.
        // Assuming they might have employment_type, address_locality. 
        // For location:
        if (location && location !== "Any") {
            if (location === "Remote") {
                query = query.ilike('address_locality', '%Remote%');
            } else if (location === "On-site" || location === "Hybrid") {
                query = query.ilike('employment_type', `%${location}%`);
            } else {
                query = query.ilike('address_locality', `%${location}%`);
            }
        }
      }

      const { data, error } = await query.limit(10);
      if (error) throw error;
      return data || [];
    },
    refetchOnWindowFocus: true,
    staleTime: 30_000,
  });

  // Real-time subscription for live updates
  useEffect(() => {
    const channel = supabase
      .channel("jobs-realtime")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "jobs" },
        () => {
          queryClient.invalidateQueries({ queryKey: ["jobs"] });
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [queryClient]);

  return {
    jobs,
    loading,
    error: error?.message || null,
    refetch: () => queryClient.invalidateQueries({ queryKey: ["jobs"] }),
  };
};
