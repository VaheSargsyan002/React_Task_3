import { useContext } from "react";
import { UserContext } from "./UserContextObject";

export const useUserContext = () => {
  const context = useContext(UserContext);

  if (!context) {
    throw new Error(
      "useUserContext must be used within a ProfileContextProvider",
    );
  }

  return context;
};
