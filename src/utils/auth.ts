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
  localStorage.removeItem("userId");
};

const createUserId = () => {
  return `user-${crypto.randomUUID()}`;
};

export const useAuth = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(() => getUser());
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(() => getUser() !== null);

  const handleLogin = (username: string, email: string) => {
    const user: User = {
      id: createUserId(),
      username,
      email,
      lastLogin: new Date().toISOString(),
    };
    setCurrentUser(user);
    setIsLoggedIn(true);
    localStorage.setItem("userId", user.id);
    return user;
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentUser(null);
    removeUser();
  };

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem("userId", currentUser.id);
    } else {
      localStorage.removeItem("userId");
    }
  }, [currentUser]);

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
