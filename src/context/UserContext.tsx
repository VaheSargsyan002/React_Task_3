import React, { createContext, useContext } from "react";
import type { User } from "../types/User";
import { useAuth } from "../utils/auth";

interface UserContextType {
  isLoggedIn: boolean;
  currentUser: User | null;
  handleLogin: (username: string, email: string) => void;
  handleLogout: () => void;
}

const UserContext = createContext<UserContextType | null>(null);

export const ProfileContextProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  return (
    <UserContext.Provider value={useAuth()}>{children}</UserContext.Provider>
  );
};

export const useUserContext = () => {
  const context = useContext(UserContext);

  if (!context) {
    throw new Error(
      "useUserContext must be used within a ProfileContextProvider",
    );
  }

  return context;
};
