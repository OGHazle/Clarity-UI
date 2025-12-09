// src/api/authService.ts
import type { LoginResponse, User } from '../types/auth';
import { authClient } from './clients'; // ✅ Importiere den authClient

// Die Erstellung des Clients und der Interceptor ist nicht mehr nötig

// API-Funktionen, die den authClient verwenden
export const authService = {
  login: async (email: string, password: string): Promise<LoginResponse> => {
    const formData = new FormData();
    formData.append('username', email);
    formData.append('password', password);
    
    const response = await authClient.post<LoginResponse>('/login', formData);
    return response.data;
  },

  logout: async (): Promise<void> => {
    await authClient.post('/logout');
  },

  getMe: async (): Promise<User> => {
    const response = await authClient.get<User>('/users/me');
    return response.data;
  },
};