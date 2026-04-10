import React from "react";
import ProfileCard from "./ProfileCard";
import EmailCard from "./EmailCard";
import LastLoginCard from "./LastLoginCard";

const CardsWrapper: React.FC = () => {
  return (
    <div className="cards">
      <ProfileCard />
      <EmailCard />
      <LastLoginCard />
    </div>
  );
};

export default CardsWrapper;
