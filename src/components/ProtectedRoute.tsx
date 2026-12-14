import { Navigate, Outlet } from "react-router-dom";
import { useAuthContext } from "@/contexts/AuthContext";

interface ProtectedRouteProps {
  allowedRole?: 'candidate' | 'recruiter';
}

export const ProtectedRoute = ({ allowedRole }: ProtectedRouteProps) => {
  const { user, loading, isRecruiter } = useAuthContext();

  if (loading) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRole === 'candidate' && isRecruiter) {
    return <Navigate to="/recruiter-dashboard" replace />;
  }

  if (allowedRole === 'recruiter' && !isRecruiter) {
    return <Navigate to="/candidate/dashboard" replace />;
  }

  return <Outlet />;
};
