import React from "react";
import { useUserContext } from "../context/useUserContext";
import CardLabel from "./CardLabel";

const ProfileCard: React.FC = () => {
  const context = useUserContext();

  const { currentUser } = context;

  return (
    <div className="card card-profile">
      <div className="card-top">
        <CardLabel>Profile</CardLabel>
        <div className="card-icon">👤</div>
      </div>
      <p className="card-main">{currentUser?.username}</p>
      <p className="card-sub">✅ Active user</p>
    </div>
  );
};

export default ProfileCard;
