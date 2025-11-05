import React from 'react';
import { Navigate } from 'react-router-dom';
import { ROUTES } from '../../constants/routes/routes';
import { useAuth } from '../../hooks';
import Loading from './Loading';

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return <Loading fullScreen />;
  }

  if (!isAuthenticated) {
    return <Navigate to={ROUTES.LOGIN} replace />;
  }

  return children;
};

export default ProtectedRoute;

