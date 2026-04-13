import React from "react";
import { useUserContext } from "../context/useUserContext";
import Logo from "./Logo";
import UserMenu from "./UserMenu";
import { NavLink, useNavigate } from "react-router-dom";

const Header: React.FC = () => {
  const context = useUserContext();
  const navigate = useNavigate();
  const { isLoggedIn, currentUser, handleLogout } = context;
  const userId = currentUser?.id ?? localStorage.getItem("userId");

  const onLogout = () => {
    handleLogout();
    navigate("/", { replace: true });
  };

  return (
    <header>
      <div className="header-inner">
        <Logo />
        <UserMenu
          isLoggedIn={isLoggedIn}
          currentUser={currentUser}
          onLogout={onLogout}
        />
      </div>
      <nav className="header-nav">
        {userId && <NavLink to={`/user/${userId}`}>Dashboard</NavLink>}

        {userId && <NavLink to="/create">Write Article</NavLink>}
      </nav>
    </header>
  );
};

export default Header;
