import React from "react";
import { UserContext } from "./UserContextObject";
import { useAuth } from "../utils/auth";

export const ProfileContextProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  return (
    <UserContext.Provider value={useAuth()}>{children}</UserContext.Provider>
  );
};
