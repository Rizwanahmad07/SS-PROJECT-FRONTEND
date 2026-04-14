import { useState } from "react";

export default function ExportCSVPage() {
  const [data] = useState([
    {
      name: "John A. Doe",
      email: "john.doe@example.com",
      country: "USA",
      state: "California",
      district: "Los Angeles",
      gender: "Male",
    },
    {
      name: "Jane Smith",
      email: "jane.smith@example.com",
      country: "India",
      state: "Maharashtra",
      district: "Mumbai",
      gender: "Female",
    },
  ]);

  // ✅ Export CSV Function
  const handleExport = () => {
    const headers = ["Name", "Email", "Country", "State", "District", "Gender"];

    const rows = data.map((item) =>
      [
        item.name,
        item.email,
        item.country,
        item.state,
        item.district,
        item.gender,
      ].join(",")
    );

    const csvContent = [headers.join(","), ...rows].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "students.csv";
    link.click();
  };

  return (
    <div>
      <h2 className="text-center text-primary mb-4">
        Student Management
      </h2>

      {/* Top Bar */}
      <div className="d-flex justify-content-between align-items-center mb-3">
        {/* Search */}
        <div className="d-flex gap-2">
          <input
            className="form-control"
            placeholder="Search by name or email"
            style={{ width: "300px" }}
          />
          <button className="btn btn-outline-primary">Search</button>
        </div>

        {/* Buttons */}
        <div className="d-flex gap-2">
          <button className="btn btn-outline-primary">
            👤 Add Student
          </button>

          <button className="btn btn-outline-success" onClick={handleExport}>
            ⬇ Export
          </button>
        </div>
      </div>

      {/* Records per page */}
      <div className="text-end mb-2">
        <label className="me-2">Records per page:</label>
        <select className="form-select d-inline w-auto">
          <option>5</option>
          <option>10</option>
          <option>20</option>
        </select>
      </div>

      {/* Table */}
      <table className="table table-bordered">
        <thead className="table-light">
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Country</th>
            <th>State</th>
            <th>District</th>
            <th>Gender</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {data.map((item, index) => (
            <tr key={index}>
              <td>{item.name}</td>
              <td>{item.email}</td>
              <td>{item.country}</td>
              <td>{item.state}</td>
              <td>{item.district}</td>
              <td>{item.gender}</td>
              <td>
                <button className="btn btn-warning btn-sm me-2">
                  Edit
                </button>
                <button className="btn btn-danger btn-sm">
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}