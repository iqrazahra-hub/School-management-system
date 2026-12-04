import { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import {
  getSubjects,
  createSubject,
  updateSubject,
  deleteSubject,
} from "../services/api";

function Subjects() {
  const [subjects, setSubjects] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState({
    name: "",
    code: "",
    teacher: "",
    class: "",
    credits: "",
  });

  const fetchSubjects = async () => {
    try {
      const res = await getSubjects();
      setSubjects(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchSubjects();
  }, []);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        await updateSubject(editId, form);
        alert("Subject updated!");
      } else {
        await createSubject(form);
        alert("Subject created!");
      }
      setShowModal(false);
      resetForm();
      fetchSubjects();
    } catch (err) {
      alert("Error: " + err.message);
    }
  };

  const handleEdit = (sub) => {
    setEditId(sub.id);
    setForm({
      name: sub.name || "",
      code: sub.code || "",
      teacher: sub.teacher || "",
      class: sub.class || "",
      credits: sub.credits || "",
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete this subject?")) {
      await deleteSubject(id);
      fetchSubjects();
    }
  };

  const resetForm = () => {
    setEditId(null);
    setForm({ name: "", code: "", teacher: "", class: "", credits: "" });
  };

  return (
    <div className="d-flex">
      <Sidebar />
      <div className="flex-grow-1 bg-light min-vh-100">
        <nav className="navbar bg-white shadow-sm px-4">
          <h4 className="mb-0">📖 Subjects Management</h4>
          <span>Welcome, Admin 👋</span>
        </nav>

        <div className="container-fluid p-4">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <div>
              <h3>Subjects</h3>
              <p className="text-muted">Manage school subjects.</p>
            </div>
            <button
              className="btn btn-primary"
              onClick={() => {
                resetForm();
                setShowModal(true);
              }}
            >
              ➕ Add New Subject
            </button>
          </div>

          <div className="card shadow-sm border-0">
            <div className="card-body">
              <table className="table table-hover">
                <thead className="table-dark">
                  <tr>
                    <th>ID</th>
                    <th>Subject Name</th>
                    <th>Code</th>
                    <th>Teacher</th>
                    <th>Class</th>
                    <th>Credits</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {subjects.map((sub) => (
                    <tr key={sub.id}>
                      <td>{sub.id}</td>
                      <td>{sub.name}</td>
                      <td>{sub.code}</td>
                      <td>{sub.teacher}</td>
                      <td>{sub.class}</td>
                      <td>{sub.credits}</td>
                      <td>
                        <button
                          className="btn btn-sm btn-warning me-2"
                          onClick={() => handleEdit(sub)}
                        >
                          ✏️ Edit
                        </button>
                        <button
                          className="btn btn-sm btn-danger"
                          onClick={() => handleDelete(sub.id)}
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
            <div className="modal-dialog">
              <div className="modal-content">
                <div className="modal-header bg-warning">
                  <h5>{editId ? "✏️ Update Subject" : "➕ Add New Subject"}</h5>
                  <button
                    className="btn-close"
                    onClick={() => setShowModal(false)}
                  ></button>
                </div>
                <form onSubmit={handleSubmit}>
                  <div className="modal-body">
                    <div className="mb-3">
                      <label className="form-label">Subject Name *</label>
                      <input
                        type="text"
                        name="name"
                        className="form-control"
                        value={form.name}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="mb-3">
                      <label className="form-label">Subject Code *</label>
                      <input
                        type="text"
                        name="code"
                        className="form-control"
                        value={form.code}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="mb-3">
                      <label className="form-label">Teacher</label>
                      <input
                        type="text"
                        name="teacher"
                        className="form-control"
                        value={form.teacher}
                        onChange={handleChange}
                      />
                    </div>
                    <div className="mb-3">
                      <label className="form-label">Class</label>
                      <input
                        type="text"
                        name="class"
                        className="form-control"
                        value={form.class}
                        onChange={handleChange}
                      />
                    </div>
                    <div className="mb-3">
                      <label className="form-label">Credits</label>
                      <input
                        type="number"
                        name="credits"
                        className="form-control"
                        value={form.credits}
                        onChange={handleChange}
                      />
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
                    <button type="submit" className="btn btn-warning">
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

export default Subjects;