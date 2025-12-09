// src/context/ChatContext.tsx
import React, { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { useCookies } from 'react-cookie';
import {  fetchChatHistory, sendChatMessage, saveMessageToHistory, uploadFile } from '../services/ChatService';
import type {Message} from "../types/interfaces"
interface ChatContextType {
  messages: Message[];
  sendMessage: (text: string) => Promise<void>;
  uploadFileAndNotify: (file: File) => Promise<void>;
  isLoading: boolean;
}

const ChatContext = createContext<ChatContextType | undefined>(undefined);

interface ChatProviderProps {
  children: ReactNode; 
  username: string;
}

// Konstante für die Begrüßung
const INITIAL_BOT_MESSAGE: Message = {
  id: 'init-welcome',
  role: 'bot',
  content: "Hallo! Ich bin dein KI-Assistent. Wie kann ich dir heute helfen? Lade gerne PDFs hoch oder stelle mir eine Frage.",
  timestamp: Date.now()
};

export const ChatProvider: React.FC<ChatProviderProps> = ({ children,  username }) => {
  const [cookies, setCookie] = useCookies(['chatHistory']);
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false); // Verhindert doppeltes Laden

  // 1. LADE-LOGIK
  useEffect(() => {
    const initChat = async () => {
      let loadedMessages: Message[] = [];

      if (username) {
        // A) Eingeloggt: Lade vom Server
        setIsLoading(true);
        try {
            const historyFromServer = await fetchChatHistory(username);
            loadedMessages = historyFromServer;
        } catch (e) {
            console.error(e);
        }
        setIsLoading(false);
      } else {
        // B) Nicht eingeloggt: Lade aus Cookies
        if (cookies.chatHistory) {
          loadedMessages = cookies.chatHistory;
        }
      }

      // C) Falls alles leer ist -> Zeige Initialnachricht
      if (loadedMessages.length === 0) {
        loadedMessages = [INITIAL_BOT_MESSAGE];
      }

      setMessages(loadedMessages);
      setIsInitialized(true);
    };

    initChat();
  }, [username]); // Reagiert auf Login/Logout

  // 2. SPEICHER-LOGIK (Cookies update)
  useEffect(() => {
    // Nur speichern, wenn wir schon initialisiert sind und Nachrichten haben
    if (isInitialized && messages.length > 0) {
      setCookie('chatHistory', messages, { path: '/', maxAge: 7 * 24 * 60 * 60 });
    }
  }, [messages, isInitialized, setCookie]);

  const sendMessage = async (text: string) => {
    if (!text.trim() || isLoading) return; // Guard clause

    const userMessage: Message = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: text,
      timestamp: Date.now(),
    };

    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);

    try {
      // Wenn User eingeloggt, sende an Server, sonst Mock oder Fehler
      if (username) {
          const botResponse = await sendChatMessage(username, text);
          
          // Speichern in DB (Fire & Forget)
          saveMessageToHistory(username, 'user', text);
          saveMessageToHistory(username, 'bot', botResponse.responseText);

          const botMessage: Message = {
            id: `bot-${Date.now()}`,
            role: 'bot',
            content: botResponse.responseText,
            timestamp: Date.now(),
            relevant_uuids: botResponse.relevant_uuids,
          };
          setMessages(prev => [...prev, botMessage]);
      } else {
          // Fallback für Gast-User (optional)
          setTimeout(() => {
            setMessages(prev => [...prev, {
                id: `bot-guest-${Date.now()}`, 
                role: 'bot', 
                content: "Bitte logge dich ein, um die KI voll nutzen zu können.", 
                timestamp: Date.now()
            }]);
            setIsLoading(false);
          }, 500);
          return; 
      }

    } catch (error) {
      console.error("Fehler beim Senden:", error);
      const errorMessage: Message = {
        id: `error-${Date.now()}`,
        role: 'bot',
        content: `Es gab ein Problem: ${error instanceof Error ? error.message : 'Unbekannt'}`,
        timestamp: Date.now(),
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const uploadFileAndNotify = async (file: File) => {
    if (!username) return;

    const uploadMessage: Message = {
      id: `upload-${Date.now()}`,
      role: 'user',
      content: `📄 Lade Datei hoch: ${file.name}...`,
      timestamp: Date.now(),
    };
    setMessages(prev => [...prev, uploadMessage]);
    setIsLoading(true);

    try {
      const response = await uploadFile(username, file);
      
      let botMessageContent = `✅ Upload von "${file.name}" erfolgreich! `;
      if (response.status === 'processing') {
        botMessageContent += 'Die Datei wird verarbeitet. Du wirst benachrichtigt, sobald sie im Wissensgraphen verfügbar ist.';
      } else {
        botMessageContent += response.text_length ? `Es wurden ${response.text_length} Zeichen extrahiert.` : '';
      }

      const botMessage: Message = {
        id: `upload-response-${Date.now()}`,
        role: 'bot',
        content: botMessageContent,
        timestamp: Date.now(),
      };
      setMessages(prev => [...prev, botMessage]);

    } catch (error) {
      console.error("Fehler beim Upload:", error);
      const errorMessage: Message = {
        id: `upload-error-${Date.now()}`,
        role: 'bot',
        content: `Fehler beim Upload: ${error instanceof Error ? error.message : 'Unbekannter Fehler'}`,
        timestamp: Date.now(),
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <ChatContext.Provider value={{ messages, sendMessage, uploadFileAndNotify, isLoading }}>
      {children}
    </ChatContext.Provider>
  );
};

export const useChat = (): ChatContextType => {
  const context = useContext(ChatContext);
  if (context === undefined) {
    throw new Error('useChat muss innerhalb eines ChatProvider verwendet werden');
  }
  return context;
};