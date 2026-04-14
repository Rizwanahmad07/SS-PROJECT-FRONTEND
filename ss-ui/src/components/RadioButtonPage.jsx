import React, { useEffect, useState } from "react";
import axios from "axios";

function Student() {
  const api = "https://localhost:7207/api";

  const [students, setStudents] = useState([]);
  const [countries, setCountries] = useState([]);
  const [states, setStates] = useState([]);
  const [districts, setDistricts] = useState([]);

  const [editId, setEditId] = useState(0);
  const [deleteId, setDeleteId] = useState(0);

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("success");

  const [form, setForm] = useState({
    firstName: "",
    email: "",
    mobile: "",
    countryId: "",
    stateId: "",
    districtId: "",
    gender: ""
  });

  useEffect(() => {
    loadStudents();
    loadCountries();
  }, []);

  const showMessage = (text, type = "success") => {
    setMessage(text);
    setMessageType(type);

    setTimeout(() => {
      setMessage("");
    }, 2000);
  };

  const loadStudents = async () => {
    const res = await axios.get(`${api}/student`);
    setStudents(res.data);
  };

  const loadCountries = async () => {
    const res = await axios.get(`${api}/country`);
    setCountries(res.data);
  };

  const loadStates = async (id) => {
    const res = await axios.get(`${api}/state/bycountry/${id}`);
    setStates(res.data);
  };

  const loadDistricts = async (id) => {
    const res = await axios.get(`${api}/district/bystate/${id}`);
    setDistricts(res.data);
  };

  const clearForm = () => {
    setForm({
      firstName: "",
      email: "",
      mobile: "",
      countryId: "",
      stateId: "",
      districtId: "",
      gender: ""
    });

    setEditId(0);
    setStates([]);
    setDistricts([]);
  };

  const saveStudent = async () => {
    try {
      const payload = {
        firstName: form.firstName,
        email: form.email,
        mobile: form.mobile,
        countryId: Number(form.countryId),
        stateId: Number(form.stateId),
        districtId: Number(form.districtId),
        gender: form.gender
      };

      if (editId === 0) {
        await axios.post(`${api}/student`, payload);
        showMessage("Student Saved Successfully", "success");
      } else {
        await axios.put(`${api}/student/${editId}`, payload);
        showMessage("Student Updated Successfully", "primary");
      }

      loadStudents();
      clearForm();

    } catch (error) {
      showMessage("Save Failed", "danger");
    }
  };

  const editStudent = async (x) => {
    setEditId(x.id);

    setForm({
      firstName: x.firstName,
      email: x.email,
      mobile: x.mobile,
      countryId: x.countryId,
      stateId: x.stateId,
      districtId: x.districtId,
      gender: x.gender
    });

    await loadStates(x.countryId);
    await loadDistricts(x.stateId);
  };

  const deleteStudent = async () => {
    try {
      await axios.delete(`${api}/student/${deleteId}`);
      loadStudents();
      showMessage("Student Deleted Successfully", "danger");
    } catch {
      showMessage("Delete Failed", "danger");
    }
  };

  return (
    <div className="container mt-4">

      {/* Center Message */}
      {message && (
        <div
          className={`alert alert-${messageType} text-center position-fixed top-50 start-50 translate-middle shadow`}
          style={{ zIndex: 9999, minWidth: "300px" }}
        >
          {message}
        </div>
      )}

      <h2>Student Management</h2>

      <div className="row g-2">

        <div className="col-md-4">
          <input
            className="form-control"
            placeholder="First Name"
            value={form.firstName}
            onChange={(e) =>
              setForm({ ...form, firstName: e.target.value })
            }
          />
        </div>

        <div className="col-md-4">
          <input
            className="form-control"
            placeholder="Email"
            value={form.email}
            onChange={(e) =>
              setForm({ ...form, email: e.target.value })
            }
          />
        </div>

        <div className="col-md-4">
          <input
            className="form-control"
            placeholder="Mobile"
            value={form.mobile}
            onChange={(e) =>
              setForm({ ...form, mobile: e.target.value })
            }
          />
        </div>

        <div className="col-md-4">
          <select
            className="form-control"
            value={form.countryId}
            onChange={(e) => {
              setForm({
                ...form,
                countryId: e.target.value,
                stateId: "",
                districtId: ""
              });
              loadStates(e.target.value);
            }}
          >
            <option value="">Select Country</option>
            {countries.map((x) => (
              <option key={x.id} value={x.id}>
                {x.name}
              </option>
            ))}
          </select>
        </div>

        <div className="col-md-4">
          <select
            className="form-control"
            value={form.stateId}
            onChange={(e) => {
              setForm({
                ...form,
                stateId: e.target.value,
                districtId: ""
              });
              loadDistricts(e.target.value);
            }}
          >
            <option value="">Select State</option>
            {states.map((x) => (
              <option key={x.id} value={x.id}>
                {x.name}
              </option>
            ))}
          </select>
        </div>

        <div className="col-md-4">
          <select
            className="form-control"
            value={form.districtId}
            onChange={(e) =>
              setForm({
                ...form,
                districtId: e.target.value
              })
            }
          >
            <option value="">Select District</option>
            {districts.map((x) => (
              <option key={x.id} value={x.id}>
                {x.name}
              </option>
            ))}
          </select>
        </div>

        <div className="col-12">
          <input
            type="radio"
            name="gender"
            checked={form.gender === "Male"}
            onChange={() =>
              setForm({ ...form, gender: "Male" })
            }
          /> Male

          <input
            type="radio"
            name="gender"
            className="ms-3"
            checked={form.gender === "Female"}
            onChange={() =>
              setForm({ ...form, gender: "Female" })
            }
          /> Female
        </div>

        <div className="col-12">
          <button
            className="btn btn-primary"
            onClick={saveStudent}
          >
            {editId === 0 ? "Save Student" : "Update Student"}
          </button>

          <button
            className="btn btn-secondary ms-2"
            onClick={clearForm}
          >
            Clear
          </button>
        </div>
      </div>

      <hr />

      <table className="table table-bordered">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Mobile</th>
            <th>Country</th>
            <th>State</th>
            <th>District</th>
            <th>Gender</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {students.map((x) => (
            <tr key={x.id}>
              <td>{x.firstName}</td>
              <td>{x.email}</td>
              <td>{x.mobile}</td>
              <td>{x.country?.name}</td>
              <td>{x.state?.name}</td>
              <td>{x.district?.name}</td>
              <td>{x.gender}</td>
              <td>
                <button
                  className="btn btn-warning btn-sm"
                  onClick={() => editStudent(x)}
                >
                  Edit
                </button>

                <button
                  className="btn btn-danger btn-sm ms-2"
                  data-bs-toggle="modal"
                  data-bs-target="#deleteModal"
                  onClick={() => setDeleteId(x.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Delete Modal */}
      <div
        className="modal fade"
        id="deleteModal"
        tabIndex="-1"
      >
        <div className="modal-dialog">
          <div className="modal-content">

            <div className="modal-header">
              <h5 className="modal-title">
                Delete Confirmation
              </h5>

              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
              ></button>
            </div>

            <div className="modal-body">
              Are you sure you want to delete this student?
            </div>

            <div className="modal-footer">
              <button
                className="btn btn-secondary"
                data-bs-dismiss="modal"
              >
                Cancel
              </button>

              <button
                className="btn btn-danger"
                data-bs-dismiss="modal"
                onClick={deleteStudent}
              >
                Yes Delete
              </button>
            </div>

          </div>
        </div>
      </div>

    </div>
  );
}

export default Student;