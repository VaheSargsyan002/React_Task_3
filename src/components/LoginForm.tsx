import React, { useState } from "react";
import { useUserContext } from "../context/UserContext";
import FormInput from "./FormInput";

const LoginForm: React.FC = () => {
  const context = useUserContext();

  const { handleLogin, isLoggedIn } = context;

  const [username, setUsername] = useState<string>("");
  const [email, setEmail] = useState<string>("");

  const submitHandler = (e: React.FormEvent) => {
    e.preventDefault();
    if (username.trim() && email.trim()) {
      handleLogin(username, email);
    }
  };

  if (isLoggedIn) return null;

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
