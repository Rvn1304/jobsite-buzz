import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { supabase } from "@/integrations/supabase/client";
import { User } from "@supabase/supabase-js";

interface Profile {
    id: string;
    email: string;
    full_name: string | null;
    company_name: string | null;
    role: "user" | "recruiter" | null;
    avatar_url?: string | null;
}

interface AuthContextType {
    user: User | null;
    profile: Profile | null;
    loading: boolean;
    isRecruiter: boolean;
    isAdmin: boolean;
    signOut: () => Promise<void>;
    refreshProfile: () => Promise<void>;
    switchRole: (role: "user" | "recruiter") => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);
    const [profile, setProfile] = useState<Profile | null>(null);
    const [isAdmin, setIsAdmin] = useState(false);
    const [loading, setLoading] = useState(true);

    const fetchProfile = async (userId: string) => {
        try {
            const { data, error } = await supabase
                .from('profiles')
                .select('*')
                .eq('id', userId)
                .single();

            if (error) {
                console.warn("Error fetching profile:", error);
            }

            // Also check admin role
            const { data: roleData } = await supabase
                .from('user_roles')
                .select('role')
                .eq('user_id', userId)
                .single();
            
            if (roleData?.role === 'admin') {
                setIsAdmin(true);
            } else {
                setIsAdmin(false);
            }

            if (data) {
                setProfile(data as Profile);
            } else {
                // If profile doesn't exist, create it (happens for new social logins)
                const intendedRole = localStorage.getItem("intended_role") as Profile['role'] || "user";
                const { data: userData } = await supabase.auth.getUser();
                const user = userData.user;

                if (user) {
                    const newProfile: Profile = {
                        id: user.id,
                        email: user.email || "",
                        full_name: user.user_metadata?.full_name || user.email?.split('@')[0] || "Anonymous",
                        company_name: null,
                        role: intendedRole,
                    };

                    const { data: createdProfile, error: createError } = await supabase
                        .from('profiles')
                        .insert([newProfile])
                        .select()
                        .single();

                    if (!createError && createdProfile) {
                        setProfile(createdProfile as Profile);
                        
                        // Also sync with user_roles table
                        await supabase.from("user_roles").upsert({
                            user_id: user.id,
                            role: intendedRole === "user" ? "candidate" : "recruiter",
                        });
                    }
                }
                // Clear the intended role
                localStorage.removeItem("intended_role");
            }
        } catch (err) {
            console.error("Error in fetchProfile:", err);
        } finally {
            setLoading(false);
        }
    };

    const refreshProfile = async () => {
        if (user) {
            await fetchProfile(user.id);
        }
    };

    useEffect(() => {
        // Get initial session
        const initAuth = async () => {
            try {
                const { data: { session } } = await supabase.auth.getSession();
                if (session?.user) {
                    setUser(session.user);
                    await fetchProfile(session.user.id);
                } else {
                    setLoading(false);
                }
            } catch (error) {
                console.error("Error in initAuth:", error);
                setLoading(false);
            }
        };

        initAuth();

        // Listen for auth changes
        const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
            console.log("Auth event:", event);
            if (session?.user) {
                setUser(session.user);
                await fetchProfile(session.user.id);
            } else {
                setUser(null);
                setProfile(null);
                setLoading(false);
            }
        });

        return () => {
            subscription.unsubscribe();
        };
    }, []);

    const signOut = async () => {
        await supabase.auth.signOut();
        setUser(null);
        setProfile(null);
    };

    const switchRole = async (newRole: "user" | "recruiter") => {
        if (!user) return;
        setLoading(true);
        try {
            await supabase.auth.updateUser({ data: { role: newRole } });
            await supabase.from('profiles').update({ role: newRole }).eq('id', user.id);
            const userRoleValue = newRole === 'user' ? 'candidate' : 'recruiter';
            await supabase.from("user_roles").upsert({
                user_id: user.id,
                role: userRoleValue,
            });
            await fetchProfile(user.id);
        } catch (error) {
            console.error("Error switching role:", error);
        } finally {
            setLoading(false);
        }
    };

    const value = {
        user,
        profile,
        loading,
        isRecruiter: profile?.role === 'recruiter' || user?.user_metadata?.role === 'recruiter',
        isAdmin,
        signOut,
        refreshProfile,
        switchRole
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuthContext = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error("useAuthContext must be used within an AuthProvider");
    }
    return context;
};
