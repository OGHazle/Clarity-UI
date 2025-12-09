// src/main.tsx
import { createRoot } from "react-dom/client";
import "./index.css";
import { StrictMode } from "react";
import { RouterProvider } from "react-router-dom";
import { AuthProvider } from "./pages/AuthContext.tsx";
import { ThemeProvider } from "./colors/schemes.tsx"; // Wichtig: Dieser Provider ist notwendig!
import { router } from "./router/routes.tsx";

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error("Root element not found");
}

// Diese Props sind Platzhalter. Passe sie an deine echte Logik an oder
// erstelle sie dynamisch, wie in deiner ursprünglichen App.tsx.
const themeProviderProps = {
  mainTheme: "from-blue-800 to-blue-900 bg-linear-to-b",
  secondaryTheme: "from-blue-700 to-blue-800 bg-linear-to-b",
  buttonTheme: "bg-blue-700 hover:bg-blue-600 bg-linear-to-b",
  itemTheme: "from-blue-700 bg-linear-to-b to-blue-800",
  glassTheme: "bg-gray-900/30 backdrop-blur-sm border border-gray-900/30",
  backgroundTheme: "bg-radial from-blue-600 to-blue-900",
  cardTheme: "bg-linear-to-b from-blue-750 to-blue-900 hover:bg-blue-100/70 focus:bg-blue-200/70 shadow-lg border-1 border-white/40",
  titleTheme: "shadow-blue-200/70 text-3xl font-bold text-blue-150",
  isDarkmode: true,
  toggleTheme: () => console.log("Toggle theme function not implemented in main.tsx"),
};

createRoot(rootElement).render(
  <StrictMode>
    <AuthProvider>
      <ThemeProvider {...themeProviderProps}>
        <RouterProvider router={router} />
      </ThemeProvider>
    </AuthProvider>
  </StrictMode>
);