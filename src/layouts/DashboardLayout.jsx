import AdminSidebar from "../components/AdminSidebar";
import AdminNavbar from "../components/AdminNavbar";
import "../styles/Dashboard.css";

function DashboardLayout({ children }) {
  return (
    <div className="admin-dashboard">
      <AdminSidebar />

      <div className="admin-content">
        <AdminNavbar />

        <div style={{ marginTop: "30px" }}>
          {children}
        </div>
      </div>
    </div>
  );
}

export default DashboardLayout;
