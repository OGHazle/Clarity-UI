import React from 'react';
import { Outlet } from 'react-router-dom';
// WICHTIG: Passe den Pfad hier an, je nachdem wo deine AnimatedBackground.tsx liegt!
import AnimatedBackground from '../components/animations/AnimatedBackground'; 

const PublicPageWrapper: React.FC = () => {
    return (
        <div className="relative w-full h-screen overflow-hidden">
            
            {/* 1. Der fixierte, animierte Hintergrund (Z-Index 0) */}
            <div className="fixed inset-0 z-0">
                <AnimatedBackground />
            </div>

            {/* 2. Der Content Container: Zentriert den Kind-Inhalt (Login/Reset/Create) */}
            {/* Die Flex-Klassen sorgen für die perfekte vertikale und horizontale Zentrierung */}
            <div className="relative z-10 w-full h-full flex items-center justify-center p-4">
                {/* Hier wird die aktuelle Route (Login, Reset, Create) gerendert */}
                <Outlet /> 
            </div>

            <footer className="fixed bottom-4 left-0 right-0 text-center text-slate-400/40 text-[10px] tracking-widest pointer-events-none z-20">
              © 2025 CLARITY SYSTEMS
            </footer>
        </div>
    );
};

export default PublicPageWrapper;