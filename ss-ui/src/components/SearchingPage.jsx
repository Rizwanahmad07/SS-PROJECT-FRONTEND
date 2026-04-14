import React, { useEffect, useState } from "react";
import axios from "axios";

export default function SearchingPage() {
  const api = "https://localhost:7207/api";

  const [students, setStudents] = useState([]);
  const [countries, setCountries] = useState([]);
  const [states, setStates] = useState([]);
  const [districts, setDistricts] = useState([]);

  const [showModal, setShowModal] = useState(false);
  const [showDelete, setShowDelete] = useState(false);

  const [editId, setEditId] = useState(0);
  const [deleteId, setDeleteId] = useState(0);

  const [toast, setToast] = useState("");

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

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => {
      setToast("");
    }, 2000);
  };

  const loadStudents = async () => {
    const res = await axios.get(`${api}/searching`);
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

  const saveStudent = async () => {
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
      await axios.post(`${api}/searching`, payload);
      showToast("Student Saved Successfully");
    } else {
      await axios.put(`${api}/searching/${editId}`, payload);
      showToast("Student Updated Successfully");
    }

    loadStudents();
    clearForm();
    setShowModal(false);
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

    setShowModal(true);
  };

  const deleteStudent = async () => {
    await axios.delete(`${api}/searching/${deleteId}`);
    loadStudents();
    setShowDelete(false);
    showToast("Student Deleted Successfully");
  };

  const clearForm = () => {
    setEditId(0);

    setForm({
      firstName: "",
      email: "",
      mobile: "",
      countryId: "",
      stateId: "",
      districtId: "",
      gender: ""
    });

    setStates([]);
    setDistricts([]);
  };

  return (
    <div className="container mt-4">

      {/* Toast Message */}
      {toast && (
        <div
          className="position-fixed top-0 end-0 p-3"
          style={{ zIndex: 9999 }}
        >
          <div className="alert alert-success shadow">
            {toast}
          </div>
        </div>
      )}

      {/* Add Button */}
      <button
        className="btn btn-success mb-3"
        onClick={() => {
          clearForm();
          setShowModal(true);
        }}
      >
        + Add Student
      </button>

      {/* Table */}
      <table className="table table-bordered">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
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
              <td>{x.country?.name}</td>
              <td>{x.state?.name}</td>
              <td>{x.district?.name}</td>
              <td>{x.gender}</td>
              <td>
                <button
                  className="btn btn-warning btn-sm me-2"
                  onClick={() => editStudent(x)}
                >
                  Edit
                </button>

                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => {
                    setDeleteId(x.id);
                    setShowDelete(true);
                  }}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Add/Edit Modal */}
      {showModal && (
        <div className="modal show d-block">
          <div className="modal-dialog modal-lg">
            <div className="modal-content p-3">

              <div className="d-flex justify-content-between">
                <h4>
                  {editId === 0 ? "Add Student" : "Edit Student"}
                </h4>

                <button
                  className="btn-close"
                  onClick={() => setShowModal(false)}
                ></button>
              </div>

              <hr />

              <div className="row g-3">

                <div className="col-md-4">
                  <input
                    className="form-control"
                    placeholder="Name"
                    value={form.firstName}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        firstName: e.target.value
                      })
                    }
                  />
                </div>

                <div className="col-md-4">
                  <input
                    className="form-control"
                    placeholder="Email"
                    value={form.email}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        email: e.target.value
                      })
                    }
                  />
                </div>

                <div className="col-md-4">
                  <input
                    className="form-control"
                    placeholder="Mobile"
                    value={form.mobile}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        mobile: e.target.value
                      })
                    }
                  />
                </div>

                {/* Country */}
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

                {/* State */}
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

                {/* District */}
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

                {/* Gender */}
                <div className="col-12">
                  <input
                    type="radio"
                    checked={form.gender === "Male"}
                    onChange={() =>
                      setForm({
                        ...form,
                        gender: "Male"
                      })
                    }
                  /> Male

                  <input
                    type="radio"
                    className="ms-3"
                    checked={form.gender === "Female"}
                    onChange={() =>
                      setForm({
                        ...form,
                        gender: "Female"
                      })
                    }
                  /> Female
                </div>

                <div className="text-center mt-3">
                  <button
                    className="btn btn-primary"
                    onClick={saveStudent}
                  >
                    Save
                  </button>
                </div>

              </div>

            </div>
          </div>
        </div>
      )}

      {/* Delete Modal */}
      {showDelete && (
        <div className="modal show d-block">
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">

              <div className="modal-header bg-danger text-white">
                <h5 className="modal-title">
                  Delete Student
                </h5>

                <button
                  className="btn-close btn-close-white"
                  onClick={() => setShowDelete(false)}
                ></button>
              </div>

              <div className="modal-body text-center">
                <h5>Are you sure?</h5>
                <p>This record will be deleted permanently.</p>
              </div>

              <div className="modal-footer">
                <button
                  className="btn btn-secondary"
                  onClick={() => setShowDelete(false)}
                >
                  Cancel
                </button>

                <button
                  className="btn btn-danger"
                  onClick={deleteStudent}
                >
                  Yes Delete
                </button>
              </div>

            </div>
          </div>
        </div>
      )}

    </div>
  );
}