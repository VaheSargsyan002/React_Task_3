import React from "react";
import { useUserContext } from "../context/useUserContext";

const DashboardHeader: React.FC = () => {
  const context = useUserContext();

  const { currentUser } = context;

  const currentDate = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="dashboard-header">
      <h1>Welcome back, {currentUser?.username}!</h1>
      <p className="dashboard-date">Today is {currentDate}</p>
    </div>
  );
};

export default DashboardHeader;
