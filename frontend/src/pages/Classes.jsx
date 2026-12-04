import { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import { getClasses, createClass, updateClass, deleteClass } from "../services/api";

function Classes() {
  const [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState({ name: "", section: "", capacity: "", teacher: "", campus: "" });

  const fetchClasses = async () => {
    try {
      const res = await getClasses();
      setClasses(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      setError("Failed to load classes: " + (err.response?.status || err.message));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchClasses(); }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId) { await updateClass(editId, form); alert("Class updated!"); }
      else { await createClass(form); alert("Class created!"); }
      setShowModal(false); resetForm(); fetchClasses();
    } catch (err) { alert("Error: " + err.message); }
  };

  const handleEdit = (cls) => {
    setEditId(cls.id);
    setForm({ name: cls.name || "", section: cls.section || "", capacity: cls.capacity || "", teacher: cls.teacher || "", campus: cls.campus || "" });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete this class?")) { await deleteClass(id); fetchClasses(); }
  };

  const resetForm = () => { setEditId(null); setForm({ name: "", section: "", capacity: "", teacher: "", campus: "" }); };

  return (
    <div className="d-flex">
      <Sidebar />
      <div className="flex-grow-1 bg-light" style={{ minHeight: "100vh" }}>
        <nav className="navbar bg-white shadow-sm px-4">
          <h4 className="mb-0">📚 Classes Management</h4>
          <span>Welcome, Admin 👋</span>
        </nav>

        <div className="container-fluid p-4">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <div>
              <h3>Classes</h3>
              <p className="text-muted">Manage school classes.</p>
            </div>
            <button className="btn btn-primary" onClick={() => { resetForm(); setShowModal(true); }}>
              ➕ Add New Class
            </button>
          </div>

          {error && <div className="alert alert-danger">{error}</div>}

          <div className="card shadow-sm border-0">
            <div className="card-body">
              {loading ? (
                <div className="text-center p-5"><div className="spinner-border text-primary"></div></div>
              ) : (
                <div className="table-responsive">
                  <table className="table table-hover">
                    <thead className="table-dark">
                      <tr><th>ID</th><th>Class Name</th><th>Section</th><th>Capacity</th><th>Teacher</th><th>Campus</th><th>Actions</th></tr>
                    </thead>
                    <tbody>
                      {classes.length === 0 ? (
                        <tr><td colSpan="7" className="text-center text-muted">No classes found.</td></tr>
                      ) : classes.map((cls) => (
                        <tr key={cls.id}>
                          <td>{cls.id}</td><td>{cls.name}</td><td>{cls.section}</td>
                          <td>{cls.capacity}</td><td>{cls.teacher}</td><td>{cls.campus}</td>
                          <td>
                            <button className="btn btn-sm btn-warning me-2" onClick={() => handleEdit(cls)}>✏️ Edit</button>
                            <button className="btn btn-sm btn-danger" onClick={() => handleDelete(cls.id)}>🗑️ Delete</button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>

        {showModal && (
          <div className="modal d-block" style={{ background: "rgba(0,0,0,0.5)" }}>
            <div className="modal-dialog">
              <div className="modal-content">
                <div className="modal-header bg-success text-white">
                  <h5>{editId ? "✏️ Update Class" : "➕ Add New Class"}</h5>
                  <button className="btn-close btn-close-white" onClick={() => setShowModal(false)}></button>
                </div>
                <form onSubmit={handleSubmit}>
                  <div className="modal-body">
                    <div className="mb-3"><label className="form-label">Class Name *</label>
                      <input name="name" className="form-control" value={form.name} onChange={handleChange} required /></div>
                    <div className="mb-3"><label className="form-label">Section *</label>
                      <input name="section" className="form-control" value={form.section} onChange={handleChange} required /></div>
                    <div className="mb-3"><label className="form-label">Capacity *</label>
                      <input type="number" name="capacity" className="form-control" value={form.capacity} onChange={handleChange} required /></div>
                    <div className="mb-3"><label className="form-label">Teacher</label>
                      <input name="teacher" className="form-control" value={form.teacher} onChange={handleChange} /></div>
                    <div className="mb-3"><label className="form-label">Campus</label>
                      <input name="campus" className="form-control" value={form.campus} onChange={handleChange} /></div>
                  </div>
                  <div className="modal-footer">
                    <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
                    <button type="submit" className="btn btn-success">{editId ? "💾 Update" : "💾 Save"}</button>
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

export default Classes;   