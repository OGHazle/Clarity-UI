// Definiert die Struktur eines Benutzers
export interface User {
  id: number;
  email: string;
  name: string;
  username: string;
}

// Definiert die Struktur der Login-Antwort vom Backend
export interface LoginResponse {
  access_token: string;
  token_type: string;
  name: string;
  email: string;
  username: string;
  
}

// Definiert die Struktur des globalen Authentifizierungs-Status
export interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  token: string | null;
  loading: boolean;
}

// Definiert die Struktur des Kontexts, den wir bereitstellen
export interface AuthContextType extends AuthState {
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
}