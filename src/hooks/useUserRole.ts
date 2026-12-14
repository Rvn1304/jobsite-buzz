import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";

export type AppRole = 'admin' | 'recruiter' | 'candidate';

export const useUserRole = () => {
    const [role, setRole] = useState<AppRole | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchRole = async () => {
            try {
                const { data: { user } } = await supabase.auth.getUser();

                if (!user) {
                    setRole(null);
                    setLoading(false);
                    return;
                }

                // First try to get from user_roles table (secure)
                const { data: roleData, error: roleError } = await supabase
                    .from('user_roles')
                    .select('role')
                    .eq('user_id', user.id)
                    .single();

                if (roleData) {
                    setRole(roleData.role as AppRole);
                } else {
                    // Fallback to metadata if no DB entry (e.g. legacy/first login)
                    const metaRole = user.user_metadata?.role;
                    setRole((metaRole as AppRole) || 'candidate');
                }
            } catch (err: any) {
                console.error("Error fetching user role:", err);
                setError(err.message);
                // Default safe fallback
                setRole('candidate');
            } finally {
                setLoading(false);
            }
        };

        fetchRole();

        // Subscribe to auth changes
        const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
            if (event === 'SIGNED_OUT') {
                setRole(null);
                setLoading(false);
            } else if (event === 'SIGNED_IN' && session?.user) { // Added null check for session
                setLoading(true);
                fetchRole();
            }
        });

        return () => {
            subscription.unsubscribe();
        };
    }, []);

    const isRecruiter = role === 'recruiter';
    const isCandidate = role === 'candidate';
    const isAdmin = role === 'admin';

    return { role, loading, error, isRecruiter, isCandidate, isAdmin };
};
