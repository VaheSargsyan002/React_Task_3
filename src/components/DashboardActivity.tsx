import React from "react";
import { useUserContext } from "../context/useUserContext";
import ActivityItem from "./ActivityItem";

const DashboardActivity: React.FC = () => {
  const context = useUserContext();
  const userName = context.currentUser?.username || "User";

  return (
    <ActivityItem
      checked="🔴"
      message={`${userName} accessed the dashboard`}
      timestamp="🕢 Just now"
      status="⇝"
      className="activity-item-2"
    />
  );
};

export default DashboardActivity;
