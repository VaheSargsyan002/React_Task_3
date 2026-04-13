import React, { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { useUserContext } from "../context/useUserContext";
import FormInput from "./FormInput";

const LoginForm: React.FC = () => {
  const context = useUserContext();
  const navigate = useNavigate();

  const { handleLogin, isLoggedIn, currentUser } = context;

  const [username, setUsername] = useState<string>("");
  const [email, setEmail] = useState<string>("");

  const submitHandler = (e: React.FormEvent) => {
    e.preventDefault();
    if (username.trim() && email.trim()) {
      const user = handleLogin(username, email);
      navigate(`/user/${user.id}`);
    }
  };

  if (isLoggedIn && currentUser) {
    return <Navigate to={`/user/${currentUser.id}`} replace />;
  }

  return (
    <div className="login-container">
      <h1>Welcome Back</h1>
      <p>Sign in to access your personal dashboard</p>

      <form className="login-card" onSubmit={submitHandler}>
        <FormInput
          label={<><span style={{color: 'black'}}>👤</span> Username</>}
          type="text"
          placeholder="Enter your username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <FormInput
          label=" ✉ Email"
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <button type="submit">Sign in →</button>
      </form>
    </div>
  );
};

export default LoginForm;
