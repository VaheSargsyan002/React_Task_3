import React from "react";

const ActivityHeader: React.FC = () => {
  return (
    <div className="activity-header">
      <div className="activity-icon-wrap">
        <h3>Recent Activity</h3>

        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="white"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2" />
        </svg>
      </div>
      {/* <h3>Recent Activity</h3> */}
      <p className="activity-subtitle">Your recent dashboard activities</p>
    </div>
  );
};

export default ActivityHeader;
