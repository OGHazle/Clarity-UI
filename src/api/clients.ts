// src/api/clients.ts
import axios from 'axios';

// Lade die Basis-URLs aus den Umgebungsvariablen
export const AUTH_API_BASE_URL = import.meta.env.VITE_AUTH_API_URL;
export const CHAT_API_BASE_URL = import.meta.env.VITE_CHAT_API_URL;

// Hilfsfunktion, um den JWT-Interceptor hinzuzufügen
const createAuthenticatedClient = (baseURL: string) => {
  const client = axios.create({ baseURL });

  // Interceptor: Fügt den JWT-Token zu jeder Anfrage hinzu
  client.interceptors.request.use(
    (config) => {
      const token = localStorage.getItem('jwtToken');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    },
    (error) => Promise.reject(error)
  );

  // Interceptor: Fängt globale Fehler ab (z.B. abgelaufenes Token)
  client.interceptors.response.use(
    (response) => response,
    (error) => {
      // Nur beim Auth-Client weiterleiten, um Endlosschleifen zu vermeiden
      if (error.response && error.response.status === 401 && baseURL === AUTH_API_BASE_URL) {
        localStorage.removeItem('jwtToken');
        window.location.href = '/login';
      }
      return Promise.reject(error);
    }
  );

  return client;
};

// Erstelle und exportiere die beiden getrennten Clients
export const authClient = createAuthenticatedClient(AUTH_API_BASE_URL);
export const chatClient = createAuthenticatedClient(CHAT_API_BASE_URL);