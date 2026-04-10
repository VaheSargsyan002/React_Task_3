import React from "react";
import { ProfileContextProvider } from "./context/UserContext";
import Header from "./components/Header";
import LoginForm from "./components/LoginForm";
import Dashboard from "./components/Dashboard";
import "./App.css";

const App: React.FC = () => {
  return (
    <ProfileContextProvider>
      <Header />
      <Dashboard />
      <LoginForm />
    </ProfileContextProvider>
  );
};

export default App;
