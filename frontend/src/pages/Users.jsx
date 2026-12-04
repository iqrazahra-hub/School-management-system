import { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import {
  getUsers,
  createUser,
  updateUser,
  deleteUser,
} from "../services/api";

function Users() {
  const [users, setUsers] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState({
    username: "",
    password: "",
    email: "",
    role: "Student",
    address: "",
    phone: "",
    status: "Active",
  });

  // ===== GET LIST =====
  const fetchUsers = async () => {
    try {
      const res = await getUsers();
      setUsers(res.data);
    } catch (err) {
      console.error("Error fetching users:", err);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // ===== HANDLE INPUT =====
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // ===== SAVE / UPDATE =====
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        await updateUser(editId, form);
        alert("User updated successfully!");
      } else {
        await createUser(form);
        alert("User created successfully!");
      }
      setShowModal(false);
      resetForm();
      fetchUsers();
    } catch (err) {
      alert("Error: " + err.message);
    }
  };

  // ===== EDIT =====
  const handleEdit = (user) => {
    setEditId(user.id);
    setForm({
      username: user.username || "",
      password: "",
      email: user.email || "",
      role: user.role || "Student",
      address: user.address || "",
      phone: user.phone || "",
      status: user.status || "Active",
    });
    setShowModal(true);
  };

  // ===== DELETE =====
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      try {
        await deleteUser(id);
        alert("User deleted!");
        fetchUsers();
      } catch (err) {
        alert("Error deleting: " + err.message);
      }
    }
  };

  const resetForm = () => {
    setEditId(null);
    setForm({
      username: "",
      password: "",
      email: "",
      role: "Student",
      address: "",
      phone: "",
      status: "Active",
    });
  };

  const openAdd = () => {
    resetForm();
    setShowModal(true);
  };

  return (
    <div className="d-flex">
      <Sidebar />
      <div className="flex-grow-1 bg-light min-vh-100">
        <nav className="navbar bg-white shadow-sm px-4">
          <h4 className="mb-0">👥 Users Management</h4>
          <span>Welcome, Admin 👋</span>
        </nav>

        <div className="container-fluid p-4">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <div>
              <h3>Users</h3>
              <p className="text-muted">Manage all school users.</p>
            </div>
            <button className="btn btn-primary" onClick={openAdd}>
              ➕ Add New User
            </button>
          </div>

          <div className="card shadow-sm border-0">
            <div className="card-body">
              <div className="table-responsive">
                <table className="table table-hover">
                  <thead className="table-dark">
                    <tr>
                      <th>ID</th>
                      <th>Username</th>
                      <th>Email</th>
                      <th>Role</th>
                      <th>Phone</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((user) => (
                      <tr key={user.id}>
                        <td>{user.id}</td>
                        <td>{user.username}</td>
                        <td>{user.email}</td>
                        <td>{user.role}</td>
                        <td>{user.phone}</td>
                        <td>
                          <span
                            className={`badge bg-${
                              user.status === "Active" ? "success" : "danger"
                            }`}
                          >
                            {user.status}
                          </span>
                        </td>
                        <td>
                          <button
                            className="btn btn-sm btn-warning me-2"
                            onClick={() => handleEdit(user)}
                          >
                            ✏️ Edit
                          </button>
                          <button
                            className="btn btn-sm btn-danger"
                            onClick={() => handleDelete(user.id)}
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
        </div>

        {/* ===== MODAL ===== */}
        {showModal && (
          <div className="modal d-block" style={{ background: "rgba(0,0,0,0.5)" }}>
            <div className="modal-dialog modal-lg">
              <div className="modal-content">
                <div className="modal-header bg-primary text-white">
                  <h5>{editId ? "✏️ Update User" : "➕ Add New User"}</h5>
                  <button
                    className="btn-close btn-close-white"
                    onClick={() => setShowModal(false)}
                  ></button>
                </div>
                <form onSubmit={handleSubmit}>
                  <div className="modal-body">
                    <div className="row g-3">
                      <div className="col-md-6">
                        <label className="form-label">Username *</label>
                        <input
                          type="text"
                          name="username"
                          className="form-control"
                          value={form.username}
                          onChange={handleChange}
                          required
                        />
                      </div>
                      <div className="col-md-6">
                        <label className="form-label">Password *</label>
                        <input
                          type="password"
                          name="password"
                          className="form-control"
                          value={form.password}
                          onChange={handleChange}
                          required={!editId}
                        />
                      </div>
                      <div className="col-md-6">
                        <label className="form-label">Email *</label>
                        <input
                          type="email"
                          name="email"
                          className="form-control"
                          value={form.email}
                          onChange={handleChange}
                          required
                        />
                      </div>
                      <div className="col-md-6">
                        <label className="form-label">Role *</label>
                        <select
                          name="role"
                          className="form-select"
                          value={form.role}
                          onChange={handleChange}
                        >
                          <option>Student</option>
                          <option>Teacher</option>
                          <option>Admin</option>
                          <option>Staff</option>
                        </select>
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
                        <label className="form-label">Status</label>
                        <select
                          name="status"
                          className="form-select"
                          value={form.status}
                          onChange={handleChange}
                        >
                          <option>Active</option>
                          <option>Inactive</option>
                        </select>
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
                    <button type="submit" className="btn btn-primary">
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

export default Users;