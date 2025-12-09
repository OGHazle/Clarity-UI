// src/pages/Insights.tsx (Angepasst)
import { useState } from 'react';
import { TileCarousell } from '../components/insights/tileCarousell.tsx'; // Pfad anpassen
import { useFavorites } from '../context/FavoritesContext.tsx';
import { Template } from "../assets/templates/PageTemplate.tsx";


export function App() {
  const { favorites, toggleFavorite } = useFavorites();

  
  // Dieser State gehört zur UI dieser Seite
  const [isChatVisible,] = useState<boolean>(true);

  // ✅ Die Layout-Logik ist jetzt hier!
  const shiftClass = isChatVisible ? "translate-x-[10%]" : "translate-x-[20%]";
  const transitionClass = "ease-in-out duration-500";

  return (
    <Template>
    <main className={`col-start-2 justify-self-center aligin-self-center col-span-3 row-span-5 row-start-3 p-2 h-full w-full overflow-hidden rounded-md`}>
     
      
      <div className={`w-full max-w-[1400px] h-full aspect-auto my-8 transform ${shiftClass} ${transitionClass}`}>
        <TileCarousell
          favorites={favorites}
          toggleFavorite={toggleFavorite}
        />
      </div>

     
    </main>
    </Template>
  );
}