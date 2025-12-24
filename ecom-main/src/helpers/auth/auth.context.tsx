import { createContext } from "react";

interface AuthContextProps {
  user: any;
  isAuthenticated: boolean;
  loading: boolean;
  signIn: (credentials: { email: string; password: string }) => Promise<void>;
  signUp: (userData: any) => Promise<void>;
  signOut: () => void;
  validateSession: () => Promise<void>;
}

export const AuthContext = createContext({} as AuthContextProps);