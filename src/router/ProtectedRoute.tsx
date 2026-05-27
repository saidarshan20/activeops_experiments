import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import type { Role } from '../types';

interface ProtectedRouteProps {
  children: React.ReactNode;
  allowedRoles?: Role[];
}

export function ProtectedRoute({ children, allowedRoles }: ProtectedRouteProps) {
  const { isAuthenticated, isLoading, role } = useAuth();
  const location = useLocation();

  if (isLoading) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'var(--color-midnight-base)',
      }}>
        <div style={{
          width: 32,
          height: 32,
          border: '2px solid var(--color-gunmetal)',
          borderTopColor: 'var(--color-interactive-glow)',
          borderRadius: '50%',
          animation: 'spin 0.8s linear infinite',
        }} />
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/auth/login" state={{ from: location }} replace />;
  }

  if (allowedRoles && role && !allowedRoles.includes(role)) {
    // Redirect to the user's actual role landing
    const fallback = getRoleLanding(role);
    return <Navigate to={fallback} replace />;
  }

  return <>{children}</>;
}

function getRoleLanding(role: Role): string {
  switch (role) {
    case 'admin':       return '/admin/employees';
    case 'employee':    return '/employee/profile';
    case 'leader':      return '/leader/dashboard';
    case 'super_admin': return '/super-admin/dashboard';
    default:            return '/auth/login';
  }
}
