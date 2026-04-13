import React from "react";
import { Navigate, useParams } from "react-router-dom";
import { useUserContext } from "../context/useUserContext";
import DashboardHeader from "./DashboardHeader";
import CardsWrapper from "./CardsWrapper";
import ActivitiesWrapper from "./ActivitiesWrapper";
import NotFound from "./NotFound";

const Dashboard: React.FC = () => {
  const context = useUserContext();
  const { id } = useParams();

  const { isLoggedIn, currentUser } = context;

  if (!isLoggedIn || !currentUser) {
    return <Navigate to="/" replace />;
  }

  if (id !== currentUser.id) {
    return <NotFound />;
  }

  return (
    <main className="dashboard">
      <DashboardHeader />

      <CardsWrapper />

      <ActivitiesWrapper />
    </main>
  );
};

export default Dashboard;
