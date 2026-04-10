import React from "react";
import CardLabel from "./CardLabel";

const LastLoginCard: React.FC = () => {
  return (
    <div className="card card-login">
      <div className="card-top">
        <CardLabel>Last Login</CardLabel>
        <div className="card-icon">📅</div>
      </div>
      <p className="card-main">Today</p>
      <p className="card-sub">◴ Session active</p>
    </div>
  );
};

export default LastLoginCard;
