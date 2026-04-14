import React, { useState, useEffect } from "react";
import AuthenticationPage from "./AuthenticationPage";

export default function Navbar() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState("");
  const [showLogin, setShowLogin] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const user = localStorage.getItem("username");

    if (token) {
      setIsLoggedIn(true);
      setUsername(user);
    }
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    alert("Logged out");
    window.location.reload();
  };

  return (
    <>
      <nav
  className="navbar px-4 py-2"
  style={{
    background: "linear-gradient(90deg, #0f2027, #203a43, #2c5364)",
  }}
>
  <span className="navbar-brand text-white fw-bold">
    🚀 Shiwansh Solution 
  </span>

  <div>
    {isLoggedIn ? (
      <>
        <span className="text-white me-3">
          👤 {username}
        </span>

        <button
          className="btn btn-danger btn-sm"
          onClick={handleLogout}
        >
          Logout
        </button>
      </>
    ) : (
      <button
        className="btn btn-success btn-sm"
        onClick={() => setShowLogin(true)}
      >
        Login
      </button>
    )}
  </div>
</nav>
      {/* ✅ Login Modal */}
      {showLogin && (
        <AuthenticationPage closeModal={() => setShowLogin(false)} />
      )}
    </>
  );
}