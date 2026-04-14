import { useEffect, useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";

export default function LanguagePage() {
  // ✅ Step 1: State + Base URL
  const [languages, setLanguages] = useState([]);
  const [id, setId] = useState(0);
  const [name, setName] = useState("");

const baseUrl = "https://localhost:7207/api/Language";; // 🔥 your endpoint

  // ✅ Step 2: Load Data
  useEffect(() => {
    loadLanguages();
  }, []);

  const loadLanguages = () => {
    axios.get(baseUrl).then((res) => setLanguages(res.data));
  };

  // ✅ Step 3: Toast
  const toast = (icon, title) => {
    Swal.fire({
      toast: true,
      position: "top-end",
      icon,
      title,
      showConfirmButton: false,
      timer: 2000,
      timerProgressBar: true
    });
  };

  // ✅ Step 4: Add / Update
  const handleSave = () => {
    const data = { id, name };

    if (!name.trim()) {
      toast("warning", "Language name required");
      return;
    }

    if (id === 0) {
      axios.post(baseUrl, data).then(() => {
        toast("success", "Language added");
        loadLanguages();
      });
    } else {
      axios.put(baseUrl, data).then(() => {
        toast("success", "Language updated");
        loadLanguages();
      });
    }

    resetForm();
  };

  // ✅ Step 5: Edit
  const handleEdit = (language) => {
    setId(language.id);
    setName(language.name);
  };

  // ✅ Step 6: Delete
  const handleDelete = (langId) => {
    Swal.fire({
      title: "Delete language?",
      text: "This cannot be undone!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes"
    }).then((result) => {
      if (result.isConfirmed) {
        axios.delete(`${baseUrl}/${langId}`).then(() => {
          toast("success", "Language deleted");
          loadLanguages();
        });
      }
    });
  };

  // ✅ Step 7: Reset
  const resetForm = () => {
    setId(0);
    setName("");
  };

  // ✅ Step 8: UI (Bootstrap)
  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">Manage Languages</h2>

      <input
        type="text"
        className="form-control mb-3"
        placeholder="Enter Language Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <div className="mb-3">
        <button className="btn btn-primary me-2" onClick={handleSave}>
          {id === 0 ? "Add Language" : "Update Language"}
        </button>

        <button className="btn btn-secondary" onClick={resetForm}>
          Reset
        </button>
      </div>

      <table className="table table-bordered">
        <thead className="table-light">
          <tr>
            <th>Id</th>
            <th>Name</th>
            <th style={{ width: "200px" }}>Actions</th>
          </tr>
        </thead>

        <tbody>
          {languages.length > 0 ? (
            languages.map((lang) => (
              <tr key={lang.id}>
                <td>{lang.id}</td>
                <td>{lang.name}</td>
                <td>
                  <button
                    className="btn btn-warning btn-sm me-2"
                    onClick={() => handleEdit(lang)}
                  >
                    Edit
                  </button>

                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => handleDelete(lang.id)}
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