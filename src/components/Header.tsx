import React from "react";
import { useUserContext } from "../context/UserContext";
import Logo from "./Logo";
import UserMenu from "./UserMenu";

const Header: React.FC = () => {
  const context = useUserContext();

  const { isLoggedIn, currentUser, handleLogout } = context;

  return (
    <header>
      <div className="header-inner">
        <Logo />
        <UserMenu
          isLoggedIn={isLoggedIn}
          currentUser={currentUser}
          onLogout={handleLogout}
        />
      </div>
    </header>
  );
};

export default Header;
