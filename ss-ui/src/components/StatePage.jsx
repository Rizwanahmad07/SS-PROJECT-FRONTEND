import { useEffect, useState } from "react";
import axios from "axios";

export default function StatePage() {
  // 🔹 State variables
  const [states, setStates] = useState([]);
  const [countries, setCountries] = useState([]);

  const [id, setId] = useState(0);
  const [name, setName] = useState("");
  const [countryId, setCountryId] = useState("");

  const stateApi = "https://localhost:7207/api/State";
  const countryApi = "https://localhost:7207/api/Country";

  // 🔹 Load data on page load
  useEffect(() => {
    loadStates();
    loadCountries();
  }, []);

  // 🔹 GET STATES
  const loadStates = () => {
    axios.get(stateApi).then((res) => {
      setStates(res.data);
    });
  };

  // 🔹 GET COUNTRIES (for dropdown)
  const loadCountries = () => {
    axios.get(countryApi).then((res) => {
      setCountries(res.data);
    });
  };

  // 🔹 ADD / UPDATE
  const handleSave = () => {
    if (!name || !countryId) {
      alert("Please fill all fields");
      return;
    }

    const data = {
      id,
      name,
      countryId: parseInt(countryId)
    };

    if (id === 0) {
      // ADD
      axios.post(stateApi, data).then(() => {
        loadStates();
      });
    } else {
      // UPDATE
      axios.put(stateApi, data).then(() => {
        loadStates();
      });
    }

    resetForm();
  };

  // 🔹 EDIT
  const handleEdit = (item) => {
    setId(item.id);
    setName(item.name);
    setCountryId(item.countryId);
  };

  // 🔹 DELETE
  const handleDelete = (id) => {
    if (window.confirm("Delete this state?")) {
      axios.delete(`${stateApi}/${id}`).then(() => {
        loadStates();
      });
    }
  };

  // 🔹 RESET
  const resetForm = () => {
    setId(0);
    setName("");
    setCountryId("");
  };

  return (
    <div className="container-fluid">
      <h2 className="text-center mb-4">Manage States</h2>

      {/* 🔹 INPUTS */}
      <input
        className="form-control mb-3"
        placeholder="Enter State Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      {/* 🔹 COUNTRY DROPDOWN */}
      <select
        className="form-control mb-3"
        value={countryId}
        onChange={(e) => setCountryId(e.target.value)}
      >
        <option value="">Select Country</option>
        {countries.map((c) => (
          <option key={c.id} value={c.id}>
            {c.name}
          </option>
        ))}
      </select>

      {/* 🔹 BUTTONS */}
      <button className="btn btn-primary mb-3 me-2" onClick={handleSave}>
        {id === 0 ? "Add State" : "Update State"}
      </button>

      <button className="btn btn-secondary mb-3" onClick={resetForm}>
        Reset
      </button>

      {/* 🔹 TABLE */}
      <table className="table table-bordered w-100">
        <thead className="table-light">
          <tr>
            <th>Id</th>
            <th>State Name</th>
            <th>Country</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {states.length > 0 ? (
            states.map((s) => (
              <tr key={s.id}>
                <td>{s.id}</td>
                <td>{s.name}</td>
                <td>
                  {
                    countries.find((c) => c.id === s.countryId)?.name
                  }
                </td>
                <td>
                  <button
                    className="btn btn-warning btn-sm me-2"
                    onClick={() => handleEdit(s)}
                  >
                    Edit
                  </button>

                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => handleDelete(s.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4" className="text-center">
                No Data Found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}