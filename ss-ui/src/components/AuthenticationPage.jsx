import React, { useState } from "react";
import axios from "axios";

export default function AuthenticationPage({ closeModal }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const api = "https://localhost:7207/api/auth/login";

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(api, {
        username: email,
        password: password,
      });

      // ✅ store all required data
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.role);
      localStorage.setItem("username", res.data.username);

      alert("Login Success");

      closeModal();           // ✅ close popup
      window.location.reload(); // ✅ refresh UI

    } catch (error) {
      alert("Invalid Login");
      console.log(error);
    }
  };

  return (
    <div className="overlay">
      <div className="login-box">

        {/* Close */}
        <span className="close-btn" onClick={closeModal}>
          ×
        </span>

        <h2 className="mb-3">Login</h2>

        <form onSubmit={handleLogin}>
          <label>Username</label>
          <input
            type="text"
            className="form-control mb-2"
            placeholder="Enter username"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <label>Password</label>
          <input
            type="password"
            className="form-control mb-2"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button className="btn btn-success w-100">
            Login
          </button>
        </form>
      </div>
    </div>
  );
}