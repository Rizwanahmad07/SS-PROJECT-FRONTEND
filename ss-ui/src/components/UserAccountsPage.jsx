import React, { useEffect, useState } from "react";
import axios from "axios";

export default function UserAccountsPage() {
  const [users, setUsers] = useState([]);

  // ✅ Modal State
  const [showModal, setShowModal] = useState(false);

  // ✅ New User State
  const [newUser, setNewUser] = useState({
    username: "",
    password: "",
    role: "User",
  });

  useEffect(() => {
    fetchUsers();
  }, []);

  // ✅ Fetch Users
  const fetchUsers = async () => {
    const res = await axios.get("https://localhost:7207/api/users");
    setUsers(res.data);
  };

  // ✅ Delete User
  const deleteUser = async (id) => {
    await axios.delete(`https://localhost:7207/api/users/${id}`);
    fetchUsers();
  };

  // ✅ Handle Input
  const handleChange = (e) => {
    setNewUser({
      ...newUser,
      [e.target.name]: e.target.value,
    });
  };

  // ✅ Create User
  const createUser = async (e) => {
    e.preventDefault();

    await axios.post("https://localhost:7207/api/users", newUser);

    setShowModal(false);

    // reset form
    setNewUser({
      username: "",
      password: "",
      role: "User",
    });

    fetchUsers();
  };

  return (
    <div>
      <h2>User Accounts</h2>
      <h5>Total Users: {users.length}</h5>

      {/* ✅ Create Button */}
      <button
        className="btn btn-primary mb-3"
        onClick={() => setShowModal(true)}
      >
        + Create User
      </button>

      {/* ✅ Table */}
      <table className="table table-bordered mt-3">
        <thead>
          <tr>
            <th>Username</th>
            <th>Role</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {users.map((u) => (
            <tr key={u.id}>
              <td>{u.username}</td>

              <td>
                <span
                  className={`badge 
                    ${u.role === "SuperAdmin" ? "bg-danger" : ""}
                    ${u.role === "Admin" ? "bg-primary" : ""}
                    ${u.role === "User" ? "bg-secondary" : ""}
                  `}
                >
                  {u.role}
                </span>
              </td>

              <td>
                {u.role === "SuperAdmin" ? (
                  <span>Protected</span>
                ) : (
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => deleteUser(u.id)}
                  >
                    Delete
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* ✅ MODAL */}
      {showModal && (
        <div className="overlay">
          <div className="login-box">

            {/* Close */}
            <span
              className="close-btn"
              onClick={() => setShowModal(false)}
            >
              ×
            </span>

            <h3>Create User</h3>

            <form onSubmit={createUser}>
              <input
                name="username"
                placeholder="Username"
                value={newUser.username}
                onChange={handleChange}
                className="form-control mb-2"
              />

              <input
                name="password"
                type="password"
                placeholder="Password"
                value={newUser.password}
                onChange={handleChange}
                className="form-control mb-2"
              />

              <select
                name="role"
                value={newUser.role}
                onChange={handleChange}
                className="form-control mb-2"
              >
                <option value="User">User</option>
                <option value="Admin">Admin</option>
                <option value="SuperAdmin">SuperAdmin</option>
              </select>

              <button className="btn btn-success w-100">
                Create User
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}