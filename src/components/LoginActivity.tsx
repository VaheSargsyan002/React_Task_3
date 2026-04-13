import React from "react";
import { useUserContext } from "../context/useUserContext";
import ActivityItem from "./ActivityItem";

const LoginActivity: React.FC = () => {
  const context = useUserContext();
  const userName = context.currentUser?.username || "User";

  return (
    <ActivityItem
      checked=" 🟢"
      message={`Successfully logged in as ${userName}`}
      timestamp="🕢 Just now"
      className="activity-item-1"
    />
  );
};

export default LoginActivity;
