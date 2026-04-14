import { useState } from "react";

export default function CheckboxPage() {
  const [employees, setEmployees] = useState([]);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    name: "",
    email: "",
    mobile: "",
    country: "",
    state: "",
    district: "",
    gender: "",
    languages: [],
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // ✅ Handle checkbox (languages)
  const handleCheckbox = (lang) => {
    let updated = [...form.languages];

    if (updated.includes(lang)) {
      updated = updated.filter((l) => l !== lang);
    } else {
      updated.push(lang);
    }

    setForm({ ...form, languages: updated });
  };

  // ✅ Submit with validation
  const handleSubmit = () => {
    if (
      !form.name ||
      !form.email ||
      !form.mobile ||
      !form.country ||
      !form.state ||
      !form.district ||
      !form.gender ||
      form.languages.length === 0
    ) {
      setError("Please fill all fields");
      return;
    }

    setError("");

    setEmployees([...employees, form]);

    setForm({
      name: "",
      email: "",
      mobile: "",
      country: "",
      state: "",
      district: "",
      gender: "",
      languages: [],
    });
  };

  return (
    <div>
      <h2 className="text-center text-primary mb-4">
        Employee Management
      </h2>

      {/* ✅ Error Message */}
      {error && (
        <div className="alert alert-danger">
          {error}
        </div>
      )}

      {/* FORM */}
      <div className="row g-3 mb-3">
        <div className="col-md-4">
          <input
            className="form-control"
            placeholder="Name"
            name="name"
            value={form.name}
            onChange={handleChange}
          />
        </div>

        <div className="col-md-4">
          <input
            className="form-control"
            placeholder="Email"
            name="email"
            value={form.email}
            onChange={handleChange}
          />
        </div>

        <div className="col-md-4">
          <input
            className="form-control"
            placeholder="Mobile"
            name="mobile"
            value={form.mobile}
            onChange={handleChange}
          />
        </div>

        <div className="col-md-4">
          <select
            className="form-select"
            name="country"
            value={form.country}
            onChange={handleChange}
          >
            <option value="">Select Country</option>
            <option>India</option>
            <option>USA</option>
          </select>
        </div>

        <div className="col-md-4">
          <select
            className="form-select"
            name="state"
            value={form.state}
            onChange={handleChange}
          >
            <option value="">Select State</option>
            <option>Maharashtra</option>
            <option>California</option>
          </select>
        </div>

        <div className="col-md-4">
          <select
            className="form-select"
            name="district"
            value={form.district}
            onChange={handleChange}
          >
            <option value="">Select District</option>
            <option>Pune</option>
            <option>Los Angeles</option>
          </select>
        </div>
      </div>

      {/* Gender + Languages */}
      <div className="row mb-3">
        <div className="col-md-6">
          <label className="me-3">Gender</label>

          <input
            type="radio"
            name="gender"
            value="Male"
            checked={form.gender === "Male"}
            onChange={handleChange}
          />{" "}
          Male

          <input
            type="radio"
            name="gender"
            value="Female"
            className="ms-3"
            checked={form.gender === "Female"}
            onChange={handleChange}
          />{" "}
          Female

          <input
            type="radio"
            name="gender"
            value="Other"
            className="ms-3"
            checked={form.gender === "Other"}
            onChange={handleChange}
          />{" "}
          Other
        </div>

        <div className="col-md-6">
          <label className="me-3">Languages</label>

          <input
            type="checkbox"
            checked={form.languages.includes("English")}
            onChange={() => handleCheckbox("English")}
          />{" "}
          English

          <input
            type="checkbox"
            className="ms-3"
            checked={form.languages.includes("Hindi")}
            onChange={() => handleCheckbox("Hindi")}
          />{" "}
          Hindi

          <input
            type="checkbox"
            className="ms-3"
            checked={form.languages.includes("Marathi")}
            onChange={() => handleCheckbox("Marathi")}
          />{" "}
          Marathi
        </div>
      </div>

      {/* Button */}
      <button className="btn btn-primary mb-4" onClick={handleSubmit}>
        Add Employee
      </button>

      {/* TABLE */}
      <table className="table table-bordered">
        <thead className="table-light">
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Country</th>
            <th>State</th>
            <th>District</th>
            <th>Gender</th>
            <th>Languages</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {employees.map((emp, index) => (
            <tr key={index}>
              <td>{emp.name}</td>
              <td>{emp.email}</td>
              <td>{emp.country}</td>
              <td>{emp.state}</td>
              <td>{emp.district}</td>
              <td>{emp.gender}</td>
              <td>{emp.languages.join(", ")}</td>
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