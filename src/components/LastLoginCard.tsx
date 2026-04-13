import React from "react";
import { useUserContext } from "../context/useUserContext";
import CardLabel from "./CardLabel";

const LastLoginCard: React.FC = () => {
  const { currentUser } = useUserContext();

  const formattedLastLogin = currentUser
    ? new Date(currentUser.lastLogin).toLocaleString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
        hour: "numeric",
        minute: "2-digit",
      })
    : "No active session";

  return (
    <div className="card card-login">
      <div className="card-top">
        <CardLabel>Last Login</CardLabel>
        <div className="card-icon">📅</div>
      </div>
      <p className="card-main">{formattedLastLogin}</p>
      <p className="card-sub">◴ Session active</p>
    </div>
  );
};

export default LastLoginCard;
