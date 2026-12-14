import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import type { Tables } from "@/integrations/supabase/types";

type ExternalJob = Tables<"external_jobs">;

export const useExternalJobs = (limit: number = 10) => {
  const { data: jobs = [], isLoading: loading, error } = useQuery({
    queryKey: ["external_jobs", limit],
    queryFn: async (): Promise<ExternalJob[]> => {
      const { data, error } = await supabase
        .from("external_jobs")
        .select("*")
        .order("posted_at", { ascending: false, nullsFirst: false })
        .limit(limit);

      if (error) throw error;
      return data || [];
    },
    refetchOnWindowFocus: true,
    staleTime: 30_000,
  });

  return { jobs, loading, error: (error as Error)?.message || null };
};
