import React from 'react';
import { useNavigate } from 'react-router-dom';
// WICHTIG: Prüfe, ob dieser Pfad zu deiner AnimatedBackground.tsx korrekt ist!
import AnimatedBackground from '../components/animations/AnimatedBackground'; 


const LandingPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    // Durch 'flex items-center justify-center' wird der Inhalt perfekt zentriert
    <div className="relative w-full h-screen flex flex-col items-center justify-center overflow-hidden font-sans text-slate-800">
      
      {/* 1. Der fixierte Hintergrund */}
      <div className="fixed inset-0 z-0">
         <AnimatedBackground /> 
      </div>

      {/* Main Content - Zentriert im Viewport */}
      <main className="relative z-10 flex h-screen w-screen flex-col items-center justify-center p-6 text-center  animate-fade-in-up">
        
        <span className="text-sm md:text-base font-semibold tracking-[0.3em] text-slate-500 uppercase mb-4 animate-slide-down">
          Welcome to
        </span>

        {/* Text-Coloring für bessere Sichtbarkeit gegen den hellen Hintergrund */}
        <h1 className="text-7xl md:text-9xl font-serif italic font-bold text-transparent bg-clip-text bg-gradient-to-r from-slate-800 to-slate-600 mb-16 drop-shadow-sm leading-tight pb-2">
          Clarity
        </h1>
        
        {/* Der Call to Action Button - Navigiert nun zur separaten /login Route */}
        <div className="relative group cursor-pointer" onClick={() => navigate('/login')}>
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-300 to-indigo-300 rounded-full blur opacity-30 group-hover:opacity-60 transition duration-1000 group-hover:duration-200"></div>
            <button
            className="relative px-10 py-4 bg-white/80 backdrop-blur-sm ring-1 ring-white/50 text-slate-600 font-medium text-lg rounded-full shadow-lg hover:shadow-xl hover:bg-white hover:-translate-y-1 transition-all duration-300 flex items-center gap-3"
            >
            <span>Get Started</span>
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 text-indigo-500 group-hover:translate-x-1 transition-transform">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
            </button>
        </div>

      </main>
      
      <footer className="fixed bottom-4 left-0 right-0 text-center text-slate-400/40 text-[10px] tracking-widest pointer-events-none z-20">
        © 2025 CLARITY SYSTEMS
      </footer>
    </div>
  );
};

export default LandingPage;