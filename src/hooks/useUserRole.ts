import { useAuthContext } from "@/contexts/AuthContext";

export type AppRole = "admin" | "recruiter" | "candidate";

export const useUserRole = () => {
  const { user, profile, loading, isRecruiter, isAdmin } = useAuthContext();

  const role: AppRole | null = !user
    ? null
    : isAdmin
      ? "admin"
      : isRecruiter || profile?.role === "recruiter"
        ? "recruiter"
        : "candidate";

  return {
    role,
    loading,
    error: null,
    isRecruiter: role === "recruiter",
    isCandidate: role === "candidate",
    isAdmin: role === "admin",
  };
};
