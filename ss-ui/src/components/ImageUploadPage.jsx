import { useEffect, useState } from "react";
import axios from "axios";

export default function ImageUploadPage() {
  const [customers, setCustomers] = useState([]);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [file, setFile] = useState(null);

  const baseUrl = "https://localhost:7207/api/Customer";

  // 🔹 LOAD DATA
  useEffect(() => {
    loadCustomers();
  }, []);

  const loadCustomers = () => {
    axios.get(baseUrl).then((res) => setCustomers(res.data));
  };

  // 🔹 ADD CUSTOMER
  const handleSubmit = async () => {
    const formData = new FormData();

    formData.append("name", name);
    formData.append("email", email);
    formData.append("mobile", mobile);
    formData.append("file", file);

    await axios.post(baseUrl, formData);

    setName("");
    setEmail("");
    setMobile("");
    setFile(null);

    loadCustomers();
  };

  // 🔹 DELETE
  const handleDelete = async (id) => {
    await axios.delete(`${baseUrl}/${id}`);
    loadCustomers();
  };

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4 text-primary">
        Customer Management
      </h2>

      {/* FORM */}
      <div className="row mb-3">
        <div className="col">
          <input
            className="form-control"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="col">
          <input
            className="form-control"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="col">
          <input
            className="form-control"
            placeholder="Mobile"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
          />
        </div>
      </div>

      <input
        type="file"
        className="form-control mb-3"
        onChange={(e) => setFile(e.target.files[0])}
      />

      <button className="btn btn-primary mb-3" onClick={handleSubmit}>
        Add Customer
      </button>

      {/* TABLE */}
      <table className="table table-bordered">
        <thead className="table-light">
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Mobile</th>
            <th>Image</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {customers.map((c) => (
            <tr key={c.id}>
              <td>{c.name}</td>
              <td>{c.email}</td>
              <td>{c.mobile}</td>

              <td>
                {c.imagePath ? (
                  <img
                    src={`https://localhost:7207/images/${c.imagePath}`}
                    width="50"
                    height="50"
                    alt="img"
                  />
                ) : (
                  "No Image"
                )}
              </td>

              <td>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => handleDelete(c.id)}
                >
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