import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import {
  User as FirebaseUser,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  signOut as firebaseSignOut,
  sendPasswordResetEmail,
  updatePassword as firebaseUpdatePassword,
  updateProfile as firebaseUpdateProfile,
} from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { auth, db, googleProvider, formatFirebaseAuthError } from "@/integrations/firebase/client";

export interface Profile {
  id: string;
  email: string;
  full_name: string | null;
  company_name: string | null;
  role: "user" | "recruiter" | null;
  avatar_url?: string | null;
}

export interface AuthUser {
  id: string;
  email: string | null;
  user_metadata: {
    full_name?: string | null;
    company_name?: string | null;
    role?: "user" | "recruiter" | null;
    avatar_url?: string | null;
  };
}

interface SignUpOptions {
  fullName?: string;
  companyName?: string | null;
  role?: "user" | "recruiter";
}

interface AuthContextType {
  user: AuthUser | null;
  profile: Profile | null;
  loading: boolean;
  isRecruiter: boolean;
  isAdmin: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string, options?: SignUpOptions) => Promise<Profile>;
  signInWithGoogle: (intendedRole?: "user" | "recruiter") => Promise<Profile>;
  resetPassword: (email: string) => Promise<void>;
  changePassword: (newPassword: string) => Promise<void>;
  signOut: () => Promise<void>;
  refreshProfile: () => Promise<void>;
  switchRole: (role: "user" | "recruiter") => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const PROFILE_STORAGE_PREFIX = "jobsite_profile_";

const readLocalProfile = (uid: string): Profile | null => {
  try {
    const raw = localStorage.getItem(`${PROFILE_STORAGE_PREFIX}${uid}`);
    return raw ? (JSON.parse(raw) as Profile) : null;
  } catch {
    return null;
  }
};

const writeLocalProfile = (profile: Profile) => {
  try {
    localStorage.setItem(`${PROFILE_STORAGE_PREFIX}${profile.id}`, JSON.stringify(profile));
  } catch {
    // Ignore storage quota errors
  }
};

const toAuthUser = (fbUser: FirebaseUser, profile: Profile | null): AuthUser => ({
  id: fbUser.uid,
  email: fbUser.email,
  user_metadata: {
    full_name: profile?.full_name || fbUser.displayName || fbUser.email?.split("@")[0] || null,
    company_name: profile?.company_name || null,
    role: profile?.role || "user",
    avatar_url: profile?.avatar_url || fbUser.photoURL || null,
  },
});

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [firebaseUser, setFirebaseUser] = useState<FirebaseUser | null>(null);
  const [user, setUser] = useState<AuthUser | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);

  const loadOrCreateProfile = async (
    fbUser: FirebaseUser,
    override?: Partial<Profile>
  ): Promise<Profile> => {
    const localCached = readLocalProfile(fbUser.uid);
    const intendedRole =
      (localStorage.getItem("intended_role") as Profile["role"]) || undefined;

    let remoteProfile: Partial<Profile> | null = null;
    let adminFlag = false;

    try {
      const snap = await getDoc(doc(db, "users", fbUser.uid));
      if (snap.exists()) {
        const data = snap.data() as Partial<Profile> & { is_admin?: boolean };
        remoteProfile = data;
        adminFlag = Boolean(data.is_admin);
      }
    } catch (err) {
      console.warn("[AuthContext] Firestore profile read skipped:", err);
    }

    const resolvedProfile: Profile = {
      id: fbUser.uid,
      email: fbUser.email || override?.email || "",
      full_name:
        override?.full_name ??
        remoteProfile?.full_name ??
        localCached?.full_name ??
        fbUser.displayName ??
        fbUser.email?.split("@")[0] ??
        "User",
      company_name:
        override?.company_name ??
        remoteProfile?.company_name ??
        localCached?.company_name ??
        null,
      role:
        override?.role ??
        remoteProfile?.role ??
        localCached?.role ??
        intendedRole ??
        "user",
      avatar_url:
        override?.avatar_url ??
        remoteProfile?.avatar_url ??
        localCached?.avatar_url ??
        fbUser.photoURL ??
        null,
    };

    writeLocalProfile(resolvedProfile);
    if (intendedRole) {
      localStorage.removeItem("intended_role");
    }

    if (override || !remoteProfile) {
      setDoc(doc(db, "users", fbUser.uid), resolvedProfile, { merge: true }).catch((err) => {
        console.warn("[AuthContext] Firestore profile sync skipped:", err);
      });
    }

    setIsAdmin(adminFlag);
    setProfile(resolvedProfile);
    setUser(toAuthUser(fbUser, resolvedProfile));
    return resolvedProfile;
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (fbUser) => {
      setFirebaseUser(fbUser);
      if (fbUser) {
        try {
          await loadOrCreateProfile(fbUser);
        } catch (err) {
          console.error("[AuthContext] Error loading profile:", err);
        } finally {
          setLoading(false);
        }
      } else {
        setUser(null);
        setProfile(null);
        setIsAdmin(false);
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, []);

  const refreshProfile = async () => {
    if (firebaseUser) {
      await loadOrCreateProfile(firebaseUser);
    }
  };

  const signIn = async (email: string, password: string) => {
    try {
      const cred = await signInWithEmailAndPassword(auth, email.trim(), password);
      await loadOrCreateProfile(cred.user);
    } catch (error) {
      throw new Error(formatFirebaseAuthError(error));
    }
  };

  const signUp = async (email: string, password: string, options?: SignUpOptions) => {
    try {
      const cred = await createUserWithEmailAndPassword(auth, email.trim(), password);
      const displayName = options?.fullName?.trim() || email.split("@")[0];
      if (displayName) {
        await firebaseUpdateProfile(cred.user, { displayName }).catch(() => {});
      }
      return await loadOrCreateProfile(cred.user, {
        email: email.trim(),
        full_name: displayName,
        company_name: options?.companyName || null,
        role: options?.role || "user",
      });
    } catch (error) {
      throw new Error(formatFirebaseAuthError(error));
    }
  };

  const signInWithGoogle = async (intendedRole: "user" | "recruiter" = "user") => {
    try {
      localStorage.setItem("intended_role", intendedRole);
      const cred = await signInWithPopup(auth, googleProvider);
      return await loadOrCreateProfile(cred.user, {
        role: intendedRole,
      });
    } catch (error) {
      throw new Error(formatFirebaseAuthError(error));
    }
  };

  const resetPassword = async (email: string) => {
    try {
      await sendPasswordResetEmail(auth, email.trim(), {
        url: `${window.location.origin}/login`,
      });
    } catch (error) {
      throw new Error(formatFirebaseAuthError(error));
    }
  };

  const changePassword = async (newPassword: string) => {
    if (!auth.currentUser) {
      throw new Error("Please sign in first to update your password.");
    }
    try {
      await firebaseUpdatePassword(auth.currentUser, newPassword);
    } catch (error) {
      throw new Error(formatFirebaseAuthError(error));
    }
  };

  const signOut = async () => {
    await firebaseSignOut(auth);
    setFirebaseUser(null);
    setUser(null);
    setProfile(null);
    setIsAdmin(false);
  };

  const switchRole = async (newRole: "user" | "recruiter") => {
    if (!firebaseUser) return;
    setLoading(true);
    try {
      await loadOrCreateProfile(firebaseUser, { role: newRole });
    } catch (error) {
      console.error("Error switching role:", error);
    } finally {
      setLoading(false);
    }
  };

  const value: AuthContextType = {
    user,
    profile,
    loading,
    isRecruiter: profile?.role === "recruiter" || user?.user_metadata?.role === "recruiter",
    isAdmin,
    signIn,
    signUp,
    signInWithGoogle,
    resetPassword,
    changePassword,
    signOut,
    refreshProfile,
    switchRole,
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
