import React from "react";
import { Link } from "react-router-dom";
import { useUserContext } from "../context/useUserContext";

const NotFound: React.FC = () => {
  const { currentUser } = useUserContext();

  return (
    <main className="not-found-page">
      <section className="not-found-card">
        <p className="not-found-code">404</p>
        <h1>That page drifted away.</h1>
        <p>
          The path you entered does not exist, but the rest of the app is still
          right here.
        </p>
        <div className="not-found-actions">
          <Link to="/">Go to login</Link>
          {currentUser && <Link to={`/user/${currentUser.id}`}>Open dashboard</Link>}
        </div>
      </section>
    </main>
  );
};

export default NotFound;
