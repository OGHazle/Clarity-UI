// src/pages/tileCarousell.tsx
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "../../assets/objects/carousel.tsx";
import { useTheme } from "../../colors/schemes.tsx";
import { useState } from "react";
import { CardBase } from "../../assets/templates/cardBase.tsx";

// Interface für die Kacheldaten
interface TileData {
  id: number;
  title: string;
  link: string;
}

// Beispiel-Daten
const INITIAL_TILE_DATA: TileData[] = [
  { id: 1, title: "Role Conflicts", link: "/app/role-conflicts" },
  { id: 2, title: "Knowledge Nuggets", link: "/app/knowledge-nuggets" },
  { id: 3, title: "Email Assistant", link: "/app/email-assistant" },
  { id: 4, title: "Team Feedback", link: "/app/team-feedback" }, // Ein 4. Item hilft, den Loop besser zu sehen
];

interface TileCarousellProps {
  favorites: string[];
  toggleFavorite: (link: string) => void;
}

export function TileCarousell({ favorites, toggleFavorite }: TileCarousellProps) {
  const [tiles] = useState<TileData[]>(INITIAL_TILE_DATA);
  const { cardTheme } = useTheme();
  
  // State für API, um später evtl. Effekte hinzuzufügen
  const [api, setApi] = useState<CarouselApi>();

  // Optional: Wenn du wissen willst, welches Tile gerade aktiv ist
  // const [current, setCurrent] = useState(0);
  // useEffect(() => {
  //   if (!api) return;
  //   api.on("select", () => setCurrent(api.selectedScrollSnap()));
  // }, [api]);

  return (
    <Carousel
      setApi={setApi}
      opts={{
        align: "center", // Sorgt dafür, dass das aktive Element mittig ist
        loop: true,      // Endlos-Schleife
        skipSnaps: false, // Verhindert freies Scrollen -> erzwingt Einrasten ("Snappy")
        dragFree: false,  // false = Einrasten, true = freies Wischen wie auf Handy
      }}
      className="w-full h-full"
    >
      <CarouselContent className="-ml-4 items-center"> 
        {/* items-center sorgt für vertikale Zentrierung, falls Höhen variieren */}
        
        {tiles.map((tile) => {
          const isFavorite = favorites.includes(tile.link);
          const starIcon = isFavorite ? "★" : "☆";

          return (
            <CarouselItem
              key={tile.id}
              // HIER PASSIERT DIE MAGIE:
              // pl-4: Abstand zwischen Kacheln (passend zum -ml-4 im Parent)
              // basis-[85%]: Auf Handy fast volle Breite (modern, man sieht den Rand der nächsten)
              // md:basis-1/2: Auf Tablets/kleinen Screens -> 2 Kacheln
              // lg:basis-1/3: Auf großen Screens -> 3 Kacheln
              className="pl-4 basis-[85%] md:basis-1/2 lg:basis-1/3 flex-wrap" 
            >
              {/* Der innere Wrapper definiert das Seitenverhältnis.
                aspect-video macht sie breiter ("weite Tiles").
                Wenn du sie quadratisch willst, nutze aspect-square.
              */}
              <div className=" h-full w-full aspect-[4/3] md:aspect-square relative transition-transform duration-300 hover:scale-[1.02]">
                <CardBase
                  cardTheme={cardTheme}
                  tile={tile}
                  isFavorite={isFavorite}
                  starIcon={starIcon}
                  toggleFavorite={toggleFavorite}
                />
              </div>
            </CarouselItem>
          );
        })}
      </CarouselContent>
    </Carousel>
  );
}