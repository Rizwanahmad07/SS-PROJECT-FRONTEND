import { useState } from "react";

export default function PaginationPage() {
  const data = [
    { name: "John Doe", email: "john@example.com", country: "USA", state: "California", district: "District A", gender: "Male" },
    { name: "Jane Smith", email: "jane@example.com", country: "USA", state: "Texas", district: "District B", gender: "Female" },
    { name: "Mike Ross", email: "mike@example.com", country: "Canada", state: "Ontario", district: "District C", gender: "Male" },
    { name: "Rachel Zane", email: "rachel@example.com", country: "Canada", state: "Ontario", district: "District B", gender: "Female" },
    { name: "Harvey Specter", email: "harvey@example.com", country: "UK", state: "London", district: "District A", gender: "Male" },
    { name: "Louis Litt", email: "louis@example.com", country: "USA", state: "New York", district: "District D", gender: "Male" },
    { name: "Donna Paulsen", email: "donna@example.com", country: "USA", state: "California", district: "District E", gender: "Female" }
  ];

  const [currentPage, setCurrentPage] = useState(1);
  const [recordsPerPage, setRecordsPerPage] = useState(5);

  const indexOfLast = currentPage * recordsPerPage;
  const indexOfFirst = indexOfLast - recordsPerPage;
  const currentData = data.slice(indexOfFirst, indexOfLast);

  const totalPages = Math.ceil(data.length / recordsPerPage);

  return (
    <div>
      {/* Title */}
      <h2 className="text-center text-primary mb-4">
        Student Management
      </h2>

      {/* Top Controls */}
      <div className="d-flex justify-content-between align-items-center mb-3">
        <div className="d-flex">
          <input
            className="form-control me-2"
            placeholder="Search by name or email"
            style={{ width: "250px" }}
          />
          <button className="btn btn-primary">Search</button>
        </div>

        <div>
          <label className="me-2">Records per page:</label>
          <select
            className="form-select d-inline w-auto"
            value={recordsPerPage}
            onChange={(e) => {
              setRecordsPerPage(Number(e.target.value));
              setCurrentPage(1);
            }}
          >
            <option>5</option>
            <option>10</option>
            <option>15</option>
          </select>
        </div>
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
          {currentData.map((item, index) => (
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

      {/* Pagination */}
      <div className="d-flex justify-content-center mt-3">
        <button
          className="btn btn-secondary me-2"
          disabled={currentPage === 1}
          onClick={() => setCurrentPage(currentPage - 1)}
        >
          Prev
        </button>

        <span className="align-self-center">
          Page {currentPage} of {totalPages}
        </span>

        <button
          className="btn btn-secondary ms-2"
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage(currentPage + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
}