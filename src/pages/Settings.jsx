import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import DashboardLayout from "../layouts/DashboardLayout";
import "../styles/Settings.css";

function Settings() {
  const { user } = useAuth();
  const [darkMode, setDarkMode] = useState(
    () => localStorage.getItem("darkMode") === "true"
  );

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", darkMode ? "dark" : "light");
    localStorage.setItem("darkMode", darkMode);
  }, [darkMode]);

  return (
    <DashboardLayout>
      <div className="settings-page">
        <h1>Settings</h1>
        <p className="settings-subtitle">Manage application preferences</p>

        <div className="settings-card">
          <div className="setting-item">
            <div className="setting-info">
              <span className="setting-label">Dark Mode</span>
              <span className="setting-desc">Switch between light and dark theme</span>
            </div>
            <label className="toggle-switch">
              <input
                type="checkbox"
                checked={darkMode}
                onChange={() => setDarkMode(!darkMode)}
              />
              <span className="toggle-slider"></span>
            </label>
          </div>
        </div>

        <div className="settings-card">
          <div className="setting-item">
            <div className="setting-info">
              <span className="setting-label">Account</span>
              <span className="setting-desc">Logged in as <strong>{user?.displayName || "Admin"}</strong> ({user?.role})</span>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

export default Settings;
