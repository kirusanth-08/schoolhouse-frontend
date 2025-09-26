import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";

type Props = {
  children: React.ReactNode;
  roles?: string[];
  allowedRoles?: string[]; // alias for compatibility
};

const ProtectedRoute: React.FC<Props> = ({ children, roles, allowedRoles }) => {
  const { user, loading } = useAuth();

  if (loading) return null; // or a spinner
  if (!user) return <Navigate to="/login" replace />;

  const list = roles ?? allowedRoles;
  if (list && list.length > 0 && !list.includes(user.role)) {
    return <Navigate to="/" replace />;
  }
  return <>{children}</>;
};

export default ProtectedRoute;