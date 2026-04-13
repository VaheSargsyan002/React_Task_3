import React from "react";

interface CardProps {
  label: string;
  icon: string;
  main: string;
  sub: string;
  className?: string;
}

const Card: React.FC<CardProps> = ({ label, icon, main, sub, className }) => {
  return (
    <div className={`card ${className || ""}`}>
      <div className="card-top">
        <span className="card-label">{label}</span>
        <div className="card-icon">{icon}</div>
      </div>
      <p className="card-main">{main}</p>
      <p className="card-sub">{sub}</p>
    </div>
  );
};

export default Card;
