import { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import {
  getCampuses,
  createCampus,
  updateCampus,
  deleteCampus,
} from "../services/api";

function Campus() {
  const [campuses, setCampuses] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState({
    name: "",
    location: "",
    address: "",
    phone: "",
    email: "",
    principal: "",
  });

  const fetchCampuses = async () => {
    try {
      const res = await getCampuses();
      setCampuses(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchCampuses();
  }, []);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        await updateCampus(editId, form);
        alert("Campus updated!");
      } else {
        await createCampus(form);
        alert("Campus created!");
      }
      setShowModal(false);
      resetForm();
      fetchCampuses();
    } catch (err) {
      alert("Error: " + err.message);
    }
  };

  const handleEdit = (campus) => {
    setEditId(campus.id);
    setForm({
      name: campus.name || "",
      location: campus.location || "",
      address: campus.address || "",
      phone: campus.phone || "",
      email: campus.email || "",
      principal: campus.principal || "",
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete this campus?")) {
      await deleteCampus(id);
      fetchCampuses();
    }
  };

  const resetForm = () => {
    setEditId(null);
    setForm({
      name: "",
      location: "",
      address: "",
      phone: "",
      email: "",
      principal: "",
    });
  };

  return (
    <div className="d-flex">
      <Sidebar />
      <div className="flex-grow-1 bg-light min-vh-100">
        <nav className="navbar bg-white shadow-sm px-4">
          <h4 className="mb-0">🏫 Campus Management</h4>
          <span>Welcome, Admin 👋</span>
        </nav>

        <div className="container-fluid p-4">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <div>
              <h3>Campuses</h3>
              <p className="text-muted">Manage school campuses.</p>
            </div>
            <button
              className="btn btn-primary"
              onClick={() => {
                resetForm();
                setShowModal(true);
              }}
            >
              ➕ Add New Campus
            </button>
          </div>

          <div className="card shadow-sm border-0">
            <div className="card-body">
              <table className="table table-hover">
                <thead className="table-dark">
                  <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Location</th>
                    <th>Phone</th>
                    <th>Email</th>
                    <th>Principal</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {campuses.map((campus) => (
                    <tr key={campus.id}>
                      <td>{campus.id}</td>
                      <td>{campus.name}</td>
                      <td>{campus.location}</td>
                      <td>{campus.phone}</td>
                      <td>{campus.email}</td>
                      <td>{campus.principal}</td>
                      <td>
                        <button
                          className="btn btn-sm btn-warning me-2"
                          onClick={() => handleEdit(campus)}
                        >
                          ✏️ Edit
                        </button>
                        <button
                          className="btn btn-sm btn-danger"
                          onClick={() => handleDelete(campus.id)}
                        >
                          🗑️ Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {showModal && (
          <div
            className="modal d-block"
            style={{ background: "rgba(0,0,0,0.5)" }}
          >
            <div className="modal-dialog modal-lg">
              <div className="modal-content">
                <div className="modal-header bg-danger text-white">
                  <h5>{editId ? "✏️ Update Campus" : "➕ Add New Campus"}</h5>
                  <button
                    className="btn-close btn-close-white"
                    onClick={() => setShowModal(false)}
                  ></button>
                </div>
                <form onSubmit={handleSubmit}>
                  <div className="modal-body">
                    <div className="row g-3">
                      <div className="col-md-6">
                        <label className="form-label">Campus Name *</label>
                        <input
                          type="text"
                          name="name"
                          className="form-control"
                          value={form.name}
                          onChange={handleChange}
                          required
                        />
                      </div>
                      <div className="col-md-6">
                        <label className="form-label">Location *</label>
                        <input
                          type="text"
                          name="location"
                          className="form-control"
                          value={form.location}
                          onChange={handleChange}
                          required
                        />
                      </div>
                      <div className="col-md-6">
                        <label className="form-label">Phone</label>
                        <input
                          type="text"
                          name="phone"
                          className="form-control"
                          value={form.phone}
                          onChange={handleChange}
                        />
                      </div>
                      <div className="col-md-6">
                        <label className="form-label">Email</label>
                        <input
                          type="email"
                          name="email"
                          className="form-control"
                          value={form.email}
                          onChange={handleChange}
                        />
                      </div>
                      <div className="col-md-6">
                        <label className="form-label">Principal</label>
                        <input
                          type="text"
                          name="principal"
                          className="form-control"
                          value={form.principal}
                          onChange={handleChange}
                        />
                      </div>
                      <div className="col-12">
                        <label className="form-label">Address</label>
                        <textarea
                          name="address"
                          className="form-control"
                          rows="2"
                          value={form.address}
                          onChange={handleChange}
                        ></textarea>
                      </div>
                    </div>
                  </div>
                  <div className="modal-footer">
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() => setShowModal(false)}
                    >
                      Cancel
                    </button>
                    <button type="submit" className="btn btn-danger">
                      {editId ? "💾 Update" : "💾 Save"}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Campus;