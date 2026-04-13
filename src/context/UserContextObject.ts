import { createContext } from "react";
import type { User } from "../types/User";

export interface UserContextType {
  isLoggedIn: boolean;
  currentUser: User | null;
  handleLogin: (username: string, email: string) => User;
  handleLogout: () => void;
}

export const UserContext = createContext<UserContextType | null>(null);
