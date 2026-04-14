import React, { useEffect, useState } from "react";
import axios from "axios";
import { FaUsers, FaUserShield, FaChartLine } from "react-icons/fa";

export default function DashboardPage() {
  const [data, setData] = useState({
    users: 0,
  });

  const [showWelcome, setShowWelcome] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const users = await axios.get("https://localhost:7207/api/users");

    setData({
      users: users.data.length,
    });
  };

  return (
    <div>

      {/* 🔥 HERO / POSTER SECTION */}
      <div className="dashboard-hero">
        <h1>🚀 Welcome to Shiwansh Solution</h1>
        <p>Super Admin Control Panel</p>
      </div>

      {/* 🔥 CARDS */}
      <div className="row mt-4 g-4">

        <div className="col-md-4">
          <div className="dashboard-card bg1">
            <FaUsers size={40} />
            <h4>Total Users</h4>
            <h2>{data.users}</h2>
          </div>
        </div>

        <div className="col-md-4">
          <div className="dashboard-card bg2">
            <FaUserShield size={40} />
            <h4>Role</h4>
            <h2>SuperAdmin</h2>
          </div>
        </div>

        <div className="col-md-4">
          <div className="dashboard-card bg3">
            <FaChartLine size={40} />
            <h4>Status</h4>
            <h2>Active</h2>
          </div>
        </div>

      </div>

      {/* 🔥 WELCOME POPUP */}
      {showWelcome && (
        <div className="overlay">
          <div className="login-box text-center">
            <h2>🎉 Welcome Super Admin</h2>
            <p>Manage your system easily 🚀</p>

            <button
              className="btn btn-primary"
              onClick={() => setShowWelcome(false)}
            >
              Enter Dashboard
            </button>
          </div>
        </div>
      )}

    </div>
  );
}