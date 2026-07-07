import "../styles/AdminNavbar.css";
import { useAuth } from "../context/AuthContext";

function AdminNavbar() {
  const { user } = useAuth();

  return (
    <div className="admin-navbar">
      <div className="admin-navbar-title">
        <h2>Review Hub</h2>
      </div>

      <div className="admin-navbar-right">
        <input
          type="text"
          placeholder="Search..."
          aria-label="Search"
        />

        <div className="admin-profile">
          👤 {user?.displayName || "Guest"}
        </div>
      </div>
    </div>
  );
}

export default AdminNavbar;
