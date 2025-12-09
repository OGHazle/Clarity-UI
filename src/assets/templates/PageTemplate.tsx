// assets/templates/PageTemplate.tsx (Endgültige, saubere Version)
import { useState, type ReactNode } from 'react';
import { Background } from '../objects/background';
import { TopBar } from '../../components/topbar/topBar';
import { Navbar } from '../../components/Navbar/navbar';
import { Chatbar } from '../objects/chatbar';

import { useFavorites } from '../../context/FavoritesContext';

interface TemplateProps {
  children?: ReactNode;
}

export function Template({ children }: TemplateProps) {
  // 1. Hole die globalen Zustände und Funktionen, die das Template braucht

  const { favorites } = useFavorites();
  const [isChatVisible, setIsChatVisible] = useState<boolean>(true);

  return (
    <Background>
      <TopBar />
      <Chatbar
        isChatVisible={isChatVisible}
        setIsChatVisible={setIsChatVisible}
      />
      <Navbar favorites={favorites} />
      
      {/* Hier wird der Inhalt der jeweiligen Seite gerendert */}
      {children}
    </Background>
  );
}