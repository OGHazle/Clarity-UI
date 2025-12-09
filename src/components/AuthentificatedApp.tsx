// src/components/AuthenticatedApp.tsx
import { ChatProvider } from '../context/ChatContext';
import { useAuth } from '../pages/AuthContext'; // Annahme, dass du einen useAuth Hook hast
import { RouterProvider } from 'react-router-dom';
import { router } from '../router/routes';

export function AuthenticatedApp() {
  const { user } = useAuth(); 
  
  // ✅ ÄNDERUNG: Verwende den sicheren Username aus dem User-Objekt
  const username = user?.username || null;

  return (
    <ChatProvider username={username}> {/* ✅ Prop-Name angepasst */}
      <RouterProvider router={router} />
    </ChatProvider>
  );
}