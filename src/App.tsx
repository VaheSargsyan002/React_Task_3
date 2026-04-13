import React from "react";
import { RouterProvider } from "react-router-dom";
import { ProfileContextProvider } from "./context/UserContext";
import { router } from "./router";
import "./App.css";

const App: React.FC = () => {
  return (
    <ProfileContextProvider>
      <RouterProvider router={router} />
    </ProfileContextProvider>
  );
};

export default App;
