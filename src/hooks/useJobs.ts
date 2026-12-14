import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useRef } from "react";
import { supabase } from "@/integrations/supabase/client";
import type { Tables } from "@/integrations/supabase/types";
import { sampleJobs } from "@/data/sampleJobs";
import { fetchRemotiveJobs } from "@/services/remotiveService";
import { fetchRemoteOKJobs } from "@/services/remoteOkService";

type Job = Tables<"jobs">;

export interface JobFilters {
  search?: string;
  experience?: string;
  location?: string;
  qualification?: string;
}

const normalizeEmploymentType = (type?: string | null): Job["employment_type"] => {
  const upper = (type || "FULL_TIME").toUpperCase().replace(/[\s-]+/g, "_");
  if (upper.includes("PART")) return "PART_TIME";
  if (upper.includes("CONTRACT") || upper.includes("FREELANCE")) return "CONTRACTOR";
  if (upper.includes("TEMP")) return "TEMPORARY";
  if (upper.includes("INTERN")) return "INTERN";
  return "FULL_TIME";
};

const getFallbackJobs = async (): Promise<Job[]> => {
  const nowIso = new Date().toISOString();

  const mappedSamples: Job[] = sampleJobs.map((job) => ({
    id: job.id,
    title: job.title,
    description: job.description,
    employment_type: normalizeEmploymentType(job.employmentType),
    company_name: job.hiringOrganization.name,
    company_website: job.applyUrl || job.hiringOrganization.sameAs || null,
    company_logo: job.hiringOrganization.logo || null,
    address_locality: job.jobLocation.addressLocality || (job.isRemote ? "Remote" : "Global"),
    address_region: job.jobLocation.addressRegion || null,
    address_country: job.jobLocation.addressCountry || "Global",
    is_remote: Boolean(job.isRemote),
    salary_min: job.baseSalary?.minValue ?? null,
    salary_max: job.baseSalary?.maxValue ?? null,
    salary_currency: job.baseSalary?.currency || "USD",
    salary_unit: (job.baseSalary?.unitText as Job["salary_unit"]) || "YEAR",
    valid_through: job.validThrough || null,
    qr_code: null,
    created_by: "system",
    created_at: job.datePosted ? new Date(job.datePosted).toISOString() : nowIso,
    updated_at: nowIso,
  }));

  const [remotiveRes, remoteOkRes] = await Promise.allSettled([
    fetchRemotiveJobs(),
    fetchRemoteOKJobs(),
  ]);

  const externalRaw = [
    ...(remotiveRes.status === "fulfilled" && Array.isArray(remotiveRes.value) ? remotiveRes.value : []),
    ...(remoteOkRes.status === "fulfilled" && Array.isArray(remoteOkRes.value) ? remoteOkRes.value : []),
  ];

  const mappedExternal: Job[] = externalRaw.map((job: any) => ({
    id: String(job.id),
    title: job.title || "Untitled Role",
    description: job.description || "",
    employment_type: normalizeEmploymentType(job.type),
    company_name: job.company || "Remote Company",
    company_website: job.apply_url || job.link || null,
    company_logo: typeof job.logo === "string" && job.logo.startsWith("http") ? job.logo : null,
    address_locality: job.location || "Remote",
    address_region: null,
    address_country: "Remote",
    is_remote: true,
    salary_min: null,
    salary_max: null,
    salary_currency: "USD",
    salary_unit: "YEAR",
    valid_through: null,
    qr_code: null,
    created_by: job.source || "external",
    created_at: job.posted && !isNaN(new Date(job.posted).getTime())
      ? new Date(job.posted).toISOString()
      : nowIso,
    updated_at: nowIso,
  }));

  const combined = [...mappedSamples, ...mappedExternal];
  return Array.from(new Map(combined.map((j) => [j.id, j])).values());
};

const filterJobs = (jobs: Job[], { search, location }: JobFilters): Job[] => {
  const searchTerm = search?.trim().toLowerCase();
  const locationTerm = location && location !== "Any" ? location.trim().toLowerCase() : "";

  return jobs.filter((job) => {
    if (searchTerm) {
      const haystack = `${job.title} ${job.company_name} ${job.address_locality} ${job.description}`.toLowerCase();
      if (!haystack.includes(searchTerm)) return false;
    }

    if (locationTerm) {
      if (locationTerm === "remote") {
        const isRemote = job.is_remote || job.address_locality.toLowerCase().includes("remote");
        if (!isRemote) return false;
      } else if (locationTerm === "on-site" || locationTerm === "hybrid") {
        if (!job.employment_type.toLowerCase().includes(locationTerm)) return false;
      } else if (!job.address_locality.toLowerCase().includes(locationTerm)) {
        return false;
      }
    }

    return true;
  });
};

export const useJobs = (filters?: JobFilters | string) => {
  const queryClient = useQueryClient();
  const supabaseReachable = useRef(false);

  const normalizedFilters: JobFilters =
    typeof filters === "string" ? { search: filters } : filters || {};

  const { search, experience, location, qualification } = normalizedFilters;

  const { data: jobs = [], isLoading: loading, error } = useQuery({
    queryKey: ["jobs", normalizedFilters],
    queryFn: async () => {
      try {
        let query = supabase
          .from("jobs")
          .select("*")
          .order("created_at", { ascending: false });

        if (search) {
          query = query.or(`title.ilike.%${search}%,company_name.ilike.%${search}%`);
        }

        if (location && location !== "Any") {
          if (location === "Remote") {
            query = query.ilike("address_locality", "%Remote%");
          } else if (location === "On-site" || location === "Hybrid") {
            query = query.ilike("employment_type", `%${location}%`);
          } else {
            query = query.ilike("address_locality", `%${location}%`);
          }
        }

        const { data, error: supabaseError } = await query.limit(50);
        if (supabaseError) throw supabaseError;

        supabaseReachable.current = true;
        if (data && data.length > 0) {
          return data;
        }
      } catch (err) {
        supabaseReachable.current = false;
        console.warn("[useJobs] Supabase unavailable, falling back to curated & remote job feeds:", err);
      }

      const fallbackJobs = await getFallbackJobs();
      return filterJobs(fallbackJobs, { search, experience, location, qualification });
    },
    refetchOnWindowFocus: false,
    staleTime: 60_000,
  });

  useEffect(() => {
    if (!supabaseReachable.current) return;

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
  }, [queryClient, jobs.length]);

  return {
    jobs,
    loading,
    error: error?.message || null,
    refetch: () => queryClient.invalidateQueries({ queryKey: ["jobs"] }),
  };
};
