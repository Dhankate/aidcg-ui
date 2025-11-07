import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '@shared/hooks/useAuth';
import { hasPermission } from '@core/utils/checkPermission';
import AuthService from '@core/auth/authService';

interface Props {
  action: keyof typeof Permissions;
  children: React.ReactNode;
}

const ProtectedRoute: React.FC<Props> = ({ action, children }) => {
  const { role } = useAuth();
  return AuthService.isAuthenticated() && hasPermission(role, action) ? (
    <>{children}</>
  ) : (
    <Navigate to="/login" />
  );
};

export default ProtectedRoute;
