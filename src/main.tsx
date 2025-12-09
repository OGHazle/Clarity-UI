// src/main.tsx
import { createRoot } from "react-dom/client";
import "./index.css";
import { StrictMode } from "react";
import { AuthProvider } from "./pages/AuthContext.tsx";
import { ThemeProvider } from "./colors/schemes.tsx";
import { FavoritesProvider } from "./context/FavoritesContext.tsx";
import { CookiesProvider } from 'react-cookie';
import { AuthenticatedApp } from "./components/AuthentificatedApp.tsx"; // NEU!

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error("Root element not found");
}

createRoot(rootElement).render(
  <StrictMode>
    <CookiesProvider>
      <AuthProvider>
        <ThemeProvider>
          <FavoritesProvider>
            <AuthenticatedApp /> {/* NEU! */}
          </FavoritesProvider>
        </ThemeProvider>
      </AuthProvider>
    </CookiesProvider>
  </StrictMode>
);