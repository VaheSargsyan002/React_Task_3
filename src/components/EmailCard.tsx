import React from "react";
import { useUserContext } from "../context/useUserContext";
import CardLabel from "./CardLabel";

const EmailCard: React.FC = () => {
  const context = useUserContext();

  const { currentUser } = context;

  return (
    <div className="card card-email">
      <div className="card-top">
        <CardLabel>Email</CardLabel>
        <div className="card-icon">✉️</div>
      </div>
      <p className="card-main">{currentUser?.email}</p>
      <p className="card-sub">✅ Verified account</p>
    </div>
  );
};

export default EmailCard;
