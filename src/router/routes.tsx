import type { RouteObject } from "react-router-dom";
import { Outlet, Navigate } from "react-router-dom";

// Importiere die Layouts
import PublicPageWrapper from '../pages/PublicWrapper';
import { useAuth } from "@/pages/AuthContext";

// Importiere die Seiten
import LandingPage from '../pages/LandingPage';
import LoginPage from '../pages/LoginPage';
import CreateUserPage from '../pages/CreateUser';
import PasswordResetPage from '../pages/PasswordReset';

// Importiere die Insights-Komponente, die als Dashboard dient
import { App as Insights } from '../pages/Insights'; // Annahme: deine Komponente heißt 'App' und wird exportiert

// Importiere die anderen Seiten-Komponenten, die das Template selbst wrappen
import { SmartKnowledge } from "../pages/SmartKnowledge";
import { Deliverables } from "../components/ui/deliverables/deliverables";
import { RoleConflicts } from "../components/insights/roleConflicts";
import { EmailAssistant } from "../components/insights/emailAssistant";

// Die SecurityShell bleibt gleich
const ProtectedRoute = () => {
  const { isAuthenticated, loading } = useAuth();
  if (loading) return <div>Lade...</div>;
  return isAuthenticated ? <Outlet /> : <Navigate to="/login" />;
};

export const APP_ROUTES: RouteObject[] = [
  // --- ÖFFENTLICHE ROUTEN ---
  {
    path: "/",
    element: <LandingPage />,
  },
  {
    element: <PublicPageWrapper />,
    children: [
      { path: "login", element: <LoginPage /> },
      { path: "create-user", element: <CreateUserPage /> },
      { path: "reset-password", element: <PasswordResetPage /> },
    ],
  },

  // --- GESCHÜTZTE ROUTEN ---
  {
    path: "/app",
    element: <ProtectedRoute />, // Nur die SecurityShell als Wächter
    children: [
      {
        // DASHBOARD: Verwende deine bestehende Insights-Komponente
        index: true, // /app
        element: <Insights />, // <-- DEINE BESTEHENDE KOMPONENTE
      },
      {
        path: "smartknowledge", // /app/smart-knowledge
        element: <SmartKnowledge />,
      },
      {
        path: "deliverables", // /app/deliverables
        element: <Deliverables />,
      },
      {
        path: "role-conflicts", // /app/role-conflicts
        element: <RoleConflicts />,
      },
      {
        path: "email-assistant", // /app/email-assistant
        element: <EmailAssistant />,
      },
    ],
  },
];

// ... createBrowserRouter Export am Ende
import { createBrowserRouter } from "react-router-dom";
export const router = createBrowserRouter(APP_ROUTES);