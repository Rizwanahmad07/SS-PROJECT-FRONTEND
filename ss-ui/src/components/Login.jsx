import React, { useState } from "react";
import axios from "axios";

export default function Login() {
  const api = "https://localhost:7207/api/auth/login";

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(api, {
        username,
        password
      });

      localStorage.setItem("token", res.data.token);

      alert("Login Success");

      window.location.href = "/dashboard";

    } catch (error) {
      alert("Invalid Login");
    }
  };

  return (
    <form onSubmit={handleLogin}>
      <h2>Login</h2>

      <input
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      <br /><br />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <br /><br />

      <button type="submit">Login</button>
    </form>
  );
}