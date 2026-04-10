import { useState, useEffect } from "react";
import type { User } from "../types/User";

export const saveUser = (user: User) => {
  localStorage.setItem("user", JSON.stringify(user));
};

export const getUser = (): User | null => {
  const storedUser = localStorage.getItem("user");
  return storedUser ? JSON.parse(storedUser) : null;
};

export const removeUser = () => {
  localStorage.removeItem("user");
};

export const useAuth = () => {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  const handleLogin = (username: string, email: string) => {
    const user: User = { username, email };
    setCurrentUser(user);
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentUser(null);
    removeUser();
  };

  // check session on first load
  useEffect(() => {
    const user = getUser();
    if (user) {
      setCurrentUser(user);
      setIsLoggedIn(true);
    }
  }, []);

  // save session
  useEffect(() => {
    if (currentUser) {
      saveUser(currentUser);
    }
  }, [currentUser]);

  return {
    isLoggedIn,
    currentUser,
    handleLogin,
    handleLogout,
  };
};