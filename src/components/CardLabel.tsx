import React from "react";

interface CardLabelProps {
  children: string;
}

const CardLabel: React.FC<CardLabelProps> = ({ children }) => {
  return <span className="card-label">{children}</span>;
};

export default CardLabel;
