import { useEffect, useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";

export default function CountryPage() {
  // ✅ State
  const [countries, setCountries] = useState([]);
  const [id, setId] = useState(0);
  const [name, setName] = useState("");

  const baseUrl = "https://localhost:7207/api/Country"; // 🔥 your API

  // ✅ Load Data
  useEffect(() => {
    loadCountries();
  }, []);

  const loadCountries = () => {
    axios
      .get(baseUrl)
      .then((res) => setCountries(res.data))
      .catch((err) => console.log(err));
  };

  // ✅ Toast``
  const toast = (icon, title) => {
    Swal.fire({
      toast: true,
      position: "top-end",
      icon,
      title,
      showConfirmButton: false,
      timer: 2000
    });
  };

  // ✅ Add / Update
  const handleSave = () => {
    if (!name.trim()) {
      toast("warning", "Country name required");
      return;
    }

    const data = { id, name };

    if (id === 0) {
      axios.post(baseUrl, data).then(() => {
        toast("success", "Country added");
        loadCountries();
      });
    } else {
      axios.put(baseUrl, data).then(() => {
        toast("success", "Country updated");
        loadCountries();
      });
    }

    resetForm();
  };

  // ✅ Edit
  const handleEdit = (country) => {
    setId(country.id);
    setName(country.name);
  };

  // ✅ Delete
  const handleDelete = (cid) => {
    Swal.fire({
      title: "Delete country?",
      text: "This cannot be undone!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      confirmButtonText: "Yes"
    }).then((result) => {
      if (result.isConfirmed) {
        axios.delete(`${baseUrl}/${cid}`).then(() => {
          toast("success", "Country deleted");
          loadCountries();
        });
      }
    });
  };

  // ✅ Reset
  const resetForm = () => {
    setId(0);
    setName("");
  };

  return (
    <div className="container-fluid">
      <h2 className="text-center mb-4">Manage Countries</h2>

      {/* INPUT */}
      <input
        className="form-control mb-3"
        placeholder="Enter Country Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      {/* BUTTONS */}
      <div className="mb-3">
        <button className="btn btn-primary me-2" onClick={handleSave}>
          {id === 0 ? "Add Country" : "Update Country"}
        </button>

        <button className="btn btn-secondary" onClick={resetForm}>
          Reset
        </button>
      </div>

      {/* TABLE */}
      <table className="table table-bordered w-100">
        <thead className="table-light">
          <tr>
            <th style={{ width: "20%" }}>Id</th>
            <th style={{ width: "50%" }}>Name</th>
            <th style={{ width: "30%" }}>Actions</th>
          </tr>
        </thead>

        <tbody>
          {countries.length > 0 ? (
            countries.map((c) => (
              <tr key={c.id}>
                <td>{c.id}</td>
                <td>{c.name}</td>
                <td>
                  <button
                    className="btn btn-warning btn-sm me-2"
                    onClick={() => handleEdit(c)}
                  >
                    Edit
                  </button>

                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => handleDelete(c.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="3" className="text-center">
                No Data Found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}