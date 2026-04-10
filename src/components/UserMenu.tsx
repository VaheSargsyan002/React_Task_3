import React from "react";
import type { User } from "../types/User";

interface UserMenuProps {
  isLoggedIn: boolean;
  currentUser: User | null;
  onLogout: () => void;
}

const UserMenu: React.FC<UserMenuProps> = ({
  isLoggedIn,
  currentUser,
  onLogout,
}) => {
  return (
    <div className="header-right">
      {isLoggedIn ? (
        <>
          <div className="header-user">
            <span>Welcome back,</span>
            <strong>{currentUser?.username}</strong>
          </div>
          <button className="logout-btn" onClick={onLogout}>
            ➜] Logout
          </button>
        </>
      ) : (
        <p>Please log in to access your dashboard</p>
      )}
    </div>
  );
};

export default UserMenu;
