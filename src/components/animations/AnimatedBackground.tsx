import React, { useMemo } from 'react';

// Wir generieren die Dreiecke einmal statisch, um Re-Renders zu vermeiden
const generateTriangles = (count: number) => {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    size: Math.random() * 30 + 15, // Größe zwischen 15px und 45px
    animationDuration: `${Math.random() * 10 + 10}s`, // Langsame Bewegung (10-20s)
    animationDelay: `${Math.random() * 5}s`,
    opacity: Math.random() * 0.3 + 0.1, // Transparenz zwischen 0.1 und 0.4
    rotation: Math.random() * 360,
    direction: i % 2 === 0 ? 'animate-float' : 'animate-float-reverse',
    color: i % 3 === 0 ? 'text-blue-400' : i % 3 === 1 ? 'text-cyan-300' : 'text-indigo-300',
  }));
};

const AnimatedBackground: React.FC = () => {
  const triangles = useMemo(() => generateTriangles(15), []);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10 bg-gradient-to-br from-slate-50 via-blue-50 to-white">
      {/* Optional: Ein sehr großer weicher Farbverlauf im Hintergrund für Tiefe */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-blue-200/20 blur-[120px] rounded-full" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-indigo-200/20 blur-[120px] rounded-full" />

      {triangles.map((triangle) => (
        <div
          key={triangle.id}
          className={`absolute ${triangle.direction} ${triangle.color}`}
          style={{
            left: triangle.left,
            top: triangle.top,
            width: triangle.size,
            height: triangle.size,
            opacity: triangle.opacity,
            animationDuration: triangle.animationDuration,
            animationDelay: triangle.animationDelay,
            // Ein kleiner Blur-Effekt sorgt für Tiefenschärfe
            filter: triangle.size < 20 ? 'blur(1px)' : 'none', 
          }}
        >
          {/* SVG Dreieck */}
          <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            className="w-full h-full drop-shadow-sm"
            style={{ transform: `rotate(${triangle.rotation}deg)` }}
          >
            <path d="M12 2L2 22h20L12 2z" />
          </svg>
        </div>
      ))}
    </div>
  );
};

export default AnimatedBackground;