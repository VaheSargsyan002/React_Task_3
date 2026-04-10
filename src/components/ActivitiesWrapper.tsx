import React from "react";
import ActivityHeader from "./ActivityHeader";
import LoginActivity from "./LoginActivity";
import DashboardActivity from "./DashboardActivity";

const ActivitiesWrapper: React.FC = () => {
  return (
    <div className="activity">
      <ActivityHeader />

      <ul className="activity-list">
        <LoginActivity />
        <DashboardActivity />
      </ul>
    </div>
  );
};

export default ActivitiesWrapper;
