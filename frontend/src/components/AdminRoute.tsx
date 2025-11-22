import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

interface AdminRouteProps {
  children: React.ReactNode;
}

export const AdminRoute: React.FC<AdminRouteProps> = ({ children }) => {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-coffee-50">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-coffee-900"></div>
      </div>
    );
  }

  if (!user || user.role !== 'admin') {
    // Redirect to home if not admin (or login if not user)
    return <Navigate to="/" state={{ from: location }} replace />;
  }

  return <>{children}</>;
};
