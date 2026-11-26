
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function OwnerLogin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  function handleLogin(e) {
    e.preventDefault();

    if (username === "owner" && password === "owner123") {
      sessionStorage.setItem("ownerLoggedIn", "true");
      navigate("/owner-dashboard");
    } else {
      setError("Invalid username or password.");
    }
  }

  return (
    <div className="owner-login-page">
      <div className="owner-login-card">
        <h1>🔐 Owner Login</h1>
        <p>Green Valley School Administration</p>

        <form onSubmit={handleLogin}>
          <label>Username</label>
          <input
            type="text"
            placeholder="Enter username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {error && <p style={{ color: "red" }}>{error}</p>}

          <button type="submit">Login</button>
        </form>

        <a href="/">← Back to Home</a>
      </div>
    </div>
  );
}

export default OwnerLogin;
