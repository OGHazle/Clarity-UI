import React, { createContext, useContext, useEffect, useState,type ReactNode } from 'react';
import { useCookies } from 'react-cookie';

// =================================================================
// 1. ALLE THEME-STYLES (DEINE KONSTANTEN)
// Diese bleiben wie bisher und werden für die Logik wiederverwendet.
// =================================================================

export const mainThemeLight: string = "from-blue-200 to-blue-300 bg-linear-to-b ";
export const mainThemeDark: string = "from-blue-800 to-blue-900 bg-linear-to-b ";
export const backgroundTHemeLight: string = "bg-radial from-blue-300 to-blue-100";
export const backgroundTHemeDark: string = "bg-radial from-blue-700 to-blue-1000";
export const glassThemeLight: string = "bg-blue-250/30 backdrop-blur-sm border border-white shadow-[5px_1px_6px_0px_rgba(0,_0,_0,_0.1)] border-0.5";
export const glassThemeDark: string = "bg-gray-900/30 backdrop-blur-sm border border-gray-900/30 ";
export const secondaryThemeLight: string = "from-blue-200 to-blue-100 bg-linear-to-b ";
export const secondaryThemeDark: string = "from-blue-700 to-blue-800 bg-linear-to-b ";
export const buttonThemeLight: string = "bg-blue-250 hover:bg-blue-450 bg-linear-to-b ";
export const buttonThemeDark: string = "bg-blue-800 hover:bg-blue-900 bg-linear-to-b ";
export const itemThemeLight: string = "from-blue-80 bg-linear-to-b to-blue-450";
export const itemThemeDark: string = "from-blue-800 bg-linear-to-b to-blue-900";
export const cardThemeLight: string = " bg-linear-to-b from-blue-100 to-blue-350 hover:bg-blue-100/70 focus:bg-blue-200/70 shadow-lg border-1 border-white/90";
export const cardThemeDark: string = " bg-linear-to-b from-blue-800 to-blue-900 hover:bg-blue-100/70 focus:bg-blue-200/70 shadow-lg border-1 border-white/40";
export const TitleThemeLight: string = "shadow-blue-700/10 text-3xl font-bold text-blue-950"
export const TitleThemeDark: string = "shadow-blue-200/70 text-3xl font-bold text-blue-150"


// =================================================================
// 2. THEME-CONTEXT (NEUE LOGIK FÜR STATE UND COOKIES)
// Hier passiert die Magie: Der Theme-Status wird global verwaltet
// und in einem Cookie gespeichert, damit er erhalten bleibt.
// =================================================================

// Definiere die Struktur des Werts, den der Context bereitstellt
interface ThemeContextType {
  isDarkmode: boolean;
  toggleTheme: () => void;
  // Wir stellen auch alle Theme-Strings direkt über den Context bereit
  mainTheme: string;
  secondaryTheme: string;
  buttonTheme: string;
  itemTheme: string;
  glassTheme: string;
  backgroundTheme: string;
  cardTheme: string;
  titleTheme: string;
}

// Erstelle den Context mit einem Standardwert (undefined)
const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

// Provider-Komponente, die den State verwaltet und an Kinder weitergibt
export const ThemeProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [cookies, setCookie] = useCookies(['theme']);

  // Initialisiere den State mit dem Wert aus dem Cookie oder einem Standardwert
  const [isDarkmode, setIsDarkmode] = useState<boolean>(() => {
    const savedTheme = cookies.theme;
    // Wenn kein Cookie da ist, standardmäßig den Darkmode verwenden
    return savedTheme === 'dark' || savedTheme === undefined;
  });

  // useEffect, um das Cookie zu aktualisieren, wenn sich der State ändert
  useEffect(() => {
    setCookie('theme', isDarkmode ? 'dark' : 'light', { path: '/', sameSite: 'strict' });
  }, [isDarkmode, setCookie]);

  const toggleTheme = () => setIsDarkmode(prev => !prev);

  // Leite die aktuellen Theme-Strings basierend auf dem State ab
  const value: ThemeContextType = {
    isDarkmode,
    toggleTheme,
    mainTheme: isDarkmode ? mainThemeDark : mainThemeLight,
    secondaryTheme: isDarkmode ? secondaryThemeDark : secondaryThemeLight,
    buttonTheme: isDarkmode ? buttonThemeDark : buttonThemeLight,
    itemTheme: isDarkmode ? itemThemeDark : itemThemeLight,
    glassTheme: isDarkmode ? glassThemeDark : glassThemeLight,
    backgroundTheme: isDarkmode ? backgroundTHemeDark : backgroundTHemeLight, // Hier die Konstante mit dem Tippfehler verwenden
    cardTheme: isDarkmode ? cardThemeDark : cardThemeLight,
    titleTheme: isDarkmode ? TitleThemeDark : TitleThemeLight,
  };

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

// Custom Hook, um den Context einfach in jeder Komponente zu nutzen
export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme muss innerhalb eines ThemeProvider verwendet werden');
  }
  return context;
};