import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";

function Login() {
  const [login, setLogin] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!login || !password) {
      setError("All fields must be filled in!");
      return;
    }

    if (login === "admin" && password === "12345") {
      localStorage.setItem("token", "fake_token_123");
      navigate("/products");
    } else {
      setError("Incorrect login or password!");
    }
  };

  return (
    <div className="login-page">
      <div className="login">
        <h2>Admin Login</h2>
        <form onSubmit={handleSubmit} className="login-form">
          <input
            type="text"
            placeholder="Login"
            value={login}
            onChange={(e) => setLogin(e.target.value)}
          />

          <div className="login__password">
            <input
              type={showPass ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <span onClick={() => setShowPass(!showPass)}>
              {showPass ? <VisibilityOff /> : <Visibility />}
            </span>
          </div>

          {error && <p className="login__error">{error}</p>}
          <button type="submit">Log in</button>
        </form>
      </div>
    </div>
  );
}
export default Login;
