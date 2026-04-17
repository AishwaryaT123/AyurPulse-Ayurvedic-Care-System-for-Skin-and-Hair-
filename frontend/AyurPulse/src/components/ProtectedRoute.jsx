import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function ProtectedRoute({ allowedRoles }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen space-x-2">
        <div className="w-8 h-8 rounded-full border-4 border-emerald-500 border-t-transparent animate-spin"></div>
        <span className="text-emerald-700 font-medium">Loading...</span>
      </div>
    );
  }

  // Not logged in -> redirect to login
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Check role authorization safely
  const actualRole = user.role || 'patient'; // Default undefined roles to patient

  if (allowedRoles && !allowedRoles.includes(actualRole) && !allowedRoles.includes(user.role)) {
    if (actualRole === 'doctor') {
      return <Navigate to="/doctor-dashboard" replace />;
    } else {
      return <Navigate to="/patient-dashboard" replace />;
    }
  }

  // Authenticated and Authorized
  return <Outlet />;
}
