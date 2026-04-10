import React from "react";
import { useUserContext } from "../context/UserContext";
import DashboardHeader from "./DashboardHeader";
import CardsWrapper from "./CardsWrapper";
import ActivitiesWrapper from "./ActivitiesWrapper";

const Dashboard: React.FC = () => {
  const context = useUserContext();

  const { isLoggedIn } = context;

  if (!isLoggedIn) return null;

  return (
    <main className="dashboard">
      <DashboardHeader />

      <CardsWrapper />

      <ActivitiesWrapper />
    </main>
  );
};

export default Dashboard;
