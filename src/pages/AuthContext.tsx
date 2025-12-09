import React, { createContext, useContext, useReducer, useEffect } from 'react';
import type { ReactNode } from 'react';
import { authService } from '../api/authService';
import type { AuthState, AuthContextType, User } from '../types/auth';

// Anfangs-Status
const initialState: AuthState = {
  isAuthenticated: false,
  user: null,
  token: null,
  loading: true,
};

// Reducer für State-Änderungen
const authReducer = (state: AuthState, action: { type: string; payload?: any }): AuthState => {
  switch (action.type) {
    case 'LOGIN_SUCCESS':
      localStorage.setItem('jwtToken', action.payload.token);
      return {
        ...state,
        isAuthenticated: true,
        user: action.payload.user,
        token: action.payload.token,
        loading: false,
      };
    case 'LOGOUT':
      localStorage.removeItem('jwtToken');
      return {
        ...state,
        isAuthenticated: false,
        user: null,
        token: null,
        loading: false,
      };
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    default:
      return state;
  }
};

// Erstelle den Context
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Provider-Komponente
export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState);

useEffect(() => {
    const token = localStorage.getItem('jwtToken');
    if (token) {
      authService.getMe()
        .then(userData => {
          // Hier muss sichergestellt sein, dass userData die E-Mail enthält!
          dispatch({ type: 'LOGIN_SUCCESS', payload: { user: userData, token } });
        })
        .catch(() => {
          dispatch({ type: 'LOGOUT' });
        });
    } else {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
}, []);

 const login = async (email: string, password: string) => {
  try {
    const data = await authService.login(email, password);
    // ✅ KORREKTUR: Der User kommt jetzt vom Backend und hat bereits den richtigen Namen
    const user: User = { name: data.name, email: data.email, id: 0, username: data.username }; 
    dispatch({ type: 'LOGIN_SUCCESS', payload: { user, token: data.access_token } });
 } catch (error) {
  console.error("Login fehlgeschlagen:", error.response.data.detail);
    dispatch({ type: 'LOGOUT' });
    throw error;
  }
};





  const logout = async () => {
    try {
      await authService.logout();
    } catch (error) {
      console.error("Logout failed", error);
    } finally {
      dispatch({ type: 'LOGOUT' });
    }
  };

  const value: AuthContextType = { ...state, login, logout };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

// Custom Hook für einfachen Zugriff
export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth muss innerhalb eines AuthProvider verwendet werden');
  }
  return context;
};