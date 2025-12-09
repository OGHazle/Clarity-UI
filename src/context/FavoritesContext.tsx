// src/context/FavoritesContext.tsx

import React, { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { useCookies } from 'react-cookie';

// 1. Definiere die Struktur des Context-Wertes
interface FavoritesContextType {
  favorites: string[];
  addFavorite: (link: string) => void;
  removeFavorite: (link: string) => void;
  toggleFavorite: (link: string) => void; // Eine praktische Funktion zum Umschalten
}

// 2. Erstelle den Context
const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined);

// 3. Provider-Komponente
export const FavoritesProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [cookies, setCookie] = useCookies(['favorites']);

  const [favorites, setFavorites] = useState<string[]>(() => {
    const savedFavorites = cookies.favorites;

    // NEUE, ROBUSTERE PRÜFUNG:
    // 1. Prüfe, ob der Typ 'string' ist.
    // 2. Prüfe, ob der String nicht leer ist.
    if (typeof savedFavorites === 'string' && savedFavorites.trim() !== '') {
      try {
        return JSON.parse(savedFavorites);
      } catch (error) {
        console.error("Fehler beim Lesen der Favoriten aus dem Cookie:", error);
        // Setze das Cookie zurück, wenn es kaputt ist
        setCookie('favorites', '', { path: '/' });
        return [];
      }
    }

    // Wenn kein Cookie da ist, oder es leer/nicht-String ist, starte mit einem leeren Array.
    return [];
  });


  // useEffect, um das Cookie zu aktualisieren, wenn sich der State ändert
  useEffect(() => {
    // Wir verwenden JSON.stringify, um das Array als String im Cookie zu speichern
    setCookie('favorites', JSON.stringify(favorites), { 
      path: '/', 
      sameSite: 'strict',
      // Cookies haben eine Haltbarkeitsdauer. Ohne 'maxAge' ist es ein Session-Cookie.
      // Hier setzen wir es auf 1 Jahr (in Sekunden).
      maxAge: 365 * 24 * 60 * 60 
    });
  }, [favorites, setCookie]);

  const addFavorite = (link: string) => {
    setFavorites(prev => [...prev, link]);
  };

  const removeFavorite = (link: string) => {
    setFavorites(prev => prev.filter(fav => fav !== link));
  };
  
  const toggleFavorite = (link: string) => {
    if (favorites.includes(link)) {
      removeFavorite(link);
    } else {
      addFavorite(link);
    }
  };

  const value = {
    favorites,
    addFavorite,
    removeFavorite,
    toggleFavorite,
  };

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
};

// 4. Custom Hook für einfachen Zugriff
export const useFavorites = (): FavoritesContextType => {
  const context = useContext(FavoritesContext);
  if (context === undefined) {
    throw new Error('useFavorites muss innerhalb eines FavoritesProvider verwendet werden');
  }
  return context;
};