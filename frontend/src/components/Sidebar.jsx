import { Link, useLocation, useNavigate } from "react-router-dom";
import { useContext } from "react";
import AuthContext from "../context/AuthContext";

function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useContext(AuthContext);

  const isActive = (path) =>
    location.pathname === path ? "active" : "";

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div
      className="bg-dark text-white p-3"
      style={{ minHeight: "100vh", width: "250px", flexShrink: 0 }}
    >
      <h4 className="mb-4">🏫 School Admin</h4>
      
      {user && (
        <div className="mb-3 p-2 bg-secondary rounded">
          <small className="d-block text-muted">Logged in as</small>
          <strong>{user.username}</strong>
          <br />
          <small className="badge bg-primary">{user.role}</small>
        </div>
      )}

      <ul className="nav nav-pills flex-column gap-2">
        <li className="nav-item">
          <Link to="/" className={`nav-link ${isActive("/")}`}>
            📊 Dashboard
          </Link>
        </li>
        <li className="nav-item">
          <Link to="/users" className={`nav-link ${isActive("/users")}`}>
            👥 Users
          </Link>
        </li>
        <li className="nav-item">
  <Link to="/classes" className={`nav-link ${isActive("/classes")}`}>
    📚 Classes
  </Link>
</li>
    
        <li className="nav-item">
          <Link to="/subjects" className={`nav-link ${isActive("/subjects")}`}>
            📖 Subjects
          </Link>
        </li>
        <li className="nav-item">
          <Link to="/campus" className={`nav-link ${isActive("/campus")}`}>
            🏫 Campus
          </Link>
        </li>
        <li className="nav-item mt-4">
          <button
            onClick={handleLogout}
            className="nav-link text-danger w-100 text-start btn btn-link"
          >
            🚪 Logout
          </button>
        </li>
      </ul>
    </div>
  );
}

export default Sidebar;