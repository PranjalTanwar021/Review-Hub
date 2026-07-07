import { useState } from "react";
import { useNavigate } from "react-router";
import { useAuth } from "../context/AuthContext";
import "../styles/Login.css";

const USERS = [
  { username: "admin", password: "admin123", role: "admin" },
  { username: "dev1", password: "dev123", role: "developer" },
  { username: "dev2", password: "dev123", role: "developer" },
];

function toDisplayName(username) {
  return username.charAt(0).toUpperCase() + username.slice(1);
}

function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = () => {
    const match = USERS.find(
      (u) => u.username === username && u.password === password
    );

    if (match) {
      login({
        username: match.username,
        role: match.role,
        displayName: toDisplayName(match.username),
      });

      if (match.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/developer");
      }
    } else {
      setError("Invalid username or password");
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleLogin();
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h1>Experience<br />Intelligence</h1>
        <p className="subtitle">Sign in to continue</p>

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          onKeyDown={handleKeyDown}
          aria-label="Username"
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          onKeyDown={handleKeyDown}
          aria-label="Password"
        />

        {error && <p className="error" role="alert">{error}</p>}

        <button onClick={handleLogin}>Login</button>
      </div>
    </div>
  );
}

export default Login;
