// src/services/chatService.tsx
import { chatClient } from '../api/clients'; // ✅ Verwende den chatClient
import type { Message } from '../types/interfaces';

// Definiere die Endpunkte direkt hier. Das hält den Service selbstständig.
const CHAT_ENDPOINTS = {
  HISTORY: (username: string) => `/chat-history/${encodeURIComponent(username)}`,
  SEND_MESSAGE: '/api/chat-response',
  SAVE_MESSAGE: '/chat-history',
  UPLOAD_FILE: '/process-pdfs/',
};



// Lädt den gesamten Chatverlauf für einen Benutzer
export const fetchChatHistory = async (username: string): Promise<Message[]> => {
  try {
    const response = await chatClient.get<Message[]>(CHAT_ENDPOINTS.HISTORY(username));

    // ✅ NEUE, ROBUSTE PRÜFUNG:
    // Stelle sicher, dass die Antwort ein Array ist, bevor du .map() aufrufst.
    if (!Array.isArray(response.data)) {
      console.warn("API hat kein gültiges Array für den Chatverlauf zurückgegeben. Antwort:", response.data);
      return []; // Gib ein leeres Array zurück, um Fehler zu vermeiden
    }

    return response.data.map(msg => ({
      ...msg,
      id: msg.id || `msg-${Date.now()}-${Math.random()}`
    }));
  } catch (error) {
    console.error("Fehler beim Laden des Chatverlaufs:", error);
    return []; // Bei einem Netzwerkfehler ebenfalls ein leeres Array zurückgeben
  }
};

// Sendet eine neue Nachricht an den Bot
export const sendChatMessage = async (username: string, message: string): Promise<{ responseText: string; relevant_uuids?: string[] }> => { // ✅ Parametername geändert
  const response = await chatClient.post(CHAT_ENDPOINTS.SEND_MESSAGE, {
    message: message,
    type: 'rag_query',
    user_id: username, // ✅ Der Wert war schon korrekt
  });
  return response.data;
};


export const saveMessageToHistory = async (username: string, role: 'user' | 'bot', content: string): Promise<void> => { // ✅ Parametername geändert
  await chatClient.post(CHAT_ENDPOINTS.SAVE_MESSAGE, {
    user_id: username, // ✅ Der Wert war schon korrekt
    role,
    content
  });
};

// Lädt eine Datei hoch (z.B. für OCR)
export const uploadFile = async (username: string, file: File): Promise<any> => { // ✅ Parametername geändert
  const formData = new FormData();
  formData.append('file', file);
  formData.append('user_id', username); // ✅ Der Wert war schon korrekt

  const response = await chatClient.post(CHAT_ENDPOINTS.UPLOAD_FILE, formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return response.data;
};