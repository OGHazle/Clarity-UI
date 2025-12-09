import React from 'react';
import { Outlet, Navigate } from 'react-router-dom';
import { useAuth } from '../pages/AuthContext';

const SecurityShell: React.FC = () => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return <div>Lade...</div>; // Optional: Ein Lade-Spinner
  }

  // Wenn nicht authentifiziert, zum Login weiterleiten
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // Wenn authentifiziert, den Inhalt der Kind-Route rendern
  return <Outlet />;
};

export default SecurityShell;