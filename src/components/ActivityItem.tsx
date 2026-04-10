import React from "react";

interface ActivityItemProps {
  checked?: string;
  message: string;
  timestamp: string;
  status?: string;

  className?: string;
}

const ActivityItem: React.FC<ActivityItemProps> = ({
  checked = "",
  message,
  timestamp,
  status = "↯",
  className,
}) => {
  return (
    <li className={`activity-item ${className || ""}`}>
      <div className="activity-item-left">
        <div className="activity-item-top">
          <span className="activity-check">{checked}</span>
          <p className="activity-message">{message}</p>
        </div>
        <p className="activity-time">{timestamp}</p>
      </div>
      <span className="activity-status">{status}</span>
    </li>
  );
};

export default ActivityItem;
