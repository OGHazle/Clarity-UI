// src/assets/logic/useChatLogic.tsx
import { useChat } from '../../context/ChatContext';

// Dieser Hook dient nur als einfache Schnittstelle zur Context-Logik
export const useChatLogic = () => {
  const { messages, sendMessage, uploadFileAndNotify, isLoading } = useChat();
  
  // Wir geben die Werte einfach weiter, genau wie es die Komponente erwartet
  return {
    messages,
    addMessage: sendMessage, // Umbenennen für die Kompatibilität mit der alten Prop
    isLoading,
    uploadFile: uploadFileAndNotify, // Neue Funktion für den Upload
  };
};