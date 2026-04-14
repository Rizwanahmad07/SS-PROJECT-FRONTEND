import { useEffect, useState } from "react";
import axios from "axios";

export default function DistrictPage() {
  const [districts, setDistricts] = useState([]);
  const [countries, setCountries] = useState([]);
  const [states, setStates] = useState([]);

  const [id, setId] = useState(0);
  const [name, setName] = useState("");
  const [countryId, setCountryId] = useState("");
  const [stateId, setStateId] = useState("");

  const districtApi = "https://localhost:7207/api/District";
  const countryApi = "https://localhost:7207/api/Country";
  const stateApi = "https://localhost:7207/api/State";

  useEffect(() => {
    loadDistricts();
    loadCountries();
  }, []);

  const loadDistricts = () => {
    axios.get(districtApi).then(res => setDistricts(res.data));
  };

  const loadCountries = () => {
    axios.get(countryApi).then(res => setCountries(res.data));
  };

  const loadStates = (countryId) => {
    axios.get(stateApi).then(res => {
      const filtered = res.data.filter(s => s.countryId === parseInt(countryId));
      setStates(filtered);
    });
  };

  const handleCountryChange = (e) => {
    const cid = e.target.value;
    setCountryId(cid);
    loadStates(cid);
  };

  const handleSave = () => {
    const data = {
      id,
      name,
      countryId: parseInt(countryId),
      stateId: parseInt(stateId)
    };

    if (!name || !countryId || !stateId) {
      alert("Fill all fields");
      return;
    }

    if (id === 0) {
      axios.post(districtApi, data).then(() => loadDistricts());
    } else {
      axios.put(districtApi, data).then(() => loadDistricts());
    }

    resetForm();
  };

  const handleEdit = (d) => {
    setId(d.id);
    setName(d.name);
    setCountryId(d.countryId);
    loadStates(d.countryId);
    setStateId(d.stateId);
  };

  const handleDelete = (id) => {
    if (window.confirm("Delete?")) {
      axios.delete(`${districtApi}/${id}`).then(() => loadDistricts());
    }
  };

  const resetForm = () => {
    setId(0);
    setName("");
    setCountryId("");
    setStateId("");
  };

  return (
    <div className="container-fluid">
      <h2 className="text-center mb-4">Manage Districts</h2>

      <input
        className="form-control mb-2"
        placeholder="District Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      {/* COUNTRY */}
      <select
        className="form-control mb-2"
        value={countryId}
        onChange={handleCountryChange}
      >
        <option value="">Select Country</option>
        {countries.map(c => (
          <option key={c.id} value={c.id}>{c.name}</option>
        ))}
      </select>

      {/* STATE */}
      <select
        className="form-control mb-3"
        value={stateId}
        onChange={(e) => setStateId(e.target.value)}
      >
        <option value="">Select State</option>
        {states.map(s => (
          <option key={s.id} value={s.id}>{s.name}</option>
        ))}
      </select>

      <button className="btn btn-primary me-2" onClick={handleSave}>
        {id === 0 ? "Add District" : "Update District"}
      </button>

      <button className="btn btn-secondary" onClick={resetForm}>
        Reset
      </button>

      <table className="table table-bordered mt-3">
        <thead>
          <tr>
            <th>Id</th>
            <th>Name</th>
            <th>Country</th>
            <th>State</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {districts.map(d => (
            <tr key={d.id}>
              <td>{d.id}</td>
              <td>{d.name}</td>
              <td>{countries.find(c => c.id === d.countryId)?.name}</td>
              <td>{states.find(s => s.id === d.stateId)?.name}</td>
              <td>
                <button onClick={() => handleEdit(d)} className="btn btn-warning btn-sm me-2">
                  Edit
                </button>
                <button onClick={() => handleDelete(d.id)} className="btn btn-danger btn-sm">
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