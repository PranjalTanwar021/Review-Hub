import { useState, useMemo, useEffect } from "react";
import { useNavigate } from "react-router";
import { useAuth } from "../context/AuthContext";
import Sidebar from "../components/Sidebar";
import CodePatchModal from "../components/CodePatchModal";
import GuideModal from "../components/GuideModal";
import "../styles/DeveloperDashboard.css";

// Load admin-approved suggestions from localStorage (set by AdminDashboard)
function getAdminApproved() {
  try {
    const raw = localStorage.getItem("reviewhub_suggestions");
    if (!raw) return [];
    const all = JSON.parse(raw);
    return all
      .filter((s) => s.status === "approved")
      .map((s) => ({
        id: s.id,
        title: s.title,
        description: s.reason || s.why || "",
        component: s.file || "—",
        priority: s.priority ? s.priority.charAt(0).toUpperCase() + s.priority.slice(1) : "Medium",
        status: "Approved",
        estimatedTime: "—",
        codePatch: s.patch || "",
        guide: s.why ? [s.why] : [],
      }));
  } catch {
    return [];
  }
}

function DeveloperDashboard() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState("dashboard");
  const [search, setSearch] = useState("");
  const [priorityFilter, setPriorityFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [componentFilter, setComponentFilter] = useState("All");
  const [patchModal, setPatchModal] = useState(null);
  const [guideModal, setGuideModal] = useState(null);
  const [darkMode, setDarkMode] = useState(
    () => localStorage.getItem("darkMode") === "true"
  );

  // Only show admin-approved suggestions
  const [adminApproved, setAdminApproved] = useState(getAdminApproved);

  // Refresh admin-approved suggestions when tab/window gets focus
  useEffect(() => {
    const handleFocus = () => setAdminApproved(getAdminApproved());
    window.addEventListener("focus", handleFocus);
    return () => window.removeEventListener("focus", handleFocus);
  }, []);

  const suggestions = adminApproved;

  const [completedIds, setCompletedIds] = useState([]);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", darkMode ? "dark" : "light");
    localStorage.setItem("darkMode", darkMode);
  }, [darkMode]);

  const components = [...new Set(suggestions.map((s) => s.component))];

  const filtered = useMemo(() => {
    return suggestions.filter((s) => {
      const matchesSearch =
        s.title.toLowerCase().includes(search.toLowerCase()) ||
        s.component.toLowerCase().includes(search.toLowerCase());
      const matchesPriority = priorityFilter === "All" || s.priority === priorityFilter;
      const currentStatus = completedIds.includes(s.id) ? "Completed" : s.status;
      const matchesStatus = statusFilter === "All" || currentStatus === statusFilter;
      const matchesComponent = componentFilter === "All" || s.component === componentFilter;
      return matchesSearch && matchesPriority && matchesStatus && matchesComponent;
    });
  }, [suggestions, search, priorityFilter, statusFilter, componentFilter, completedIds]);

  const approvedCount = suggestions.filter((s) => !completedIds.includes(s.id) && s.status === "Approved").length;
  const completedCount = completedIds.length;
  const totalCount = suggestions.length;

  const stats = [
    { label: "Approved Suggestions", value: approvedCount, type: "approved" },
    { label: "Ready to Implement", value: approvedCount, type: "ready" },
    { label: "Completed", value: completedCount, type: "completed" },
    { label: "Pending Review", value: totalCount - approvedCount - completedCount, type: "pending" },
  ];

  const [activities, setActivities] = useState([
    { action: "Completed implementation", item: "Fix Memory Leak in WebSocket Connection", time: "2 hours ago" },
    { action: "Completed implementation", item: "Optimize Bundle Size with Tree Shaking", time: "5 hours ago" },
    { action: "Viewed code patch", item: "Add Rate Limiting to API Requests", time: "1 day ago" },
    { action: "Completed implementation", item: "Add Request Caching with Service Worker", time: "2 days ago" },
    { action: "Completed implementation", item: "Refactor State Management to useReducer", time: "3 days ago" },
  ]);

  const addActivity = (action, item) => {
    const newActivity = { action, item, time: "Just now" };
    setActivities((prev) => [newActivity, ...prev]);
  };

  const markCompleted = (id) => {
    if (!completedIds.includes(id)) {
      setCompletedIds([...completedIds, id]);
      const suggestion = suggestions.find((s) => s.id === id);
      if (suggestion) {
        addActivity("Completed implementation", suggestion.title);
      }
    }
  };

  const openPatchModal = (s) => {
    setPatchModal(s);
    addActivity("Viewed code patch", s.title);
  };

  const openGuideModal = (s) => {
    setGuideModal(s);
    addActivity("Viewed implementation guide", s.title);
  };

  return (
    <div className="dashboard-layout">
      <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />
      <main className="dashboard-main">
        <div className="dashboard-header">
          <div>
            <h1>Developer Dashboard</h1>
            <p className="header-subtitle">Manage and implement approved suggestions</p>
          </div>
        </div>

        {/* Dashboard Tab */}
        {activeTab === "dashboard" && (
          <>
            {/* Stats Cards */}
            <div className="stats-grid">
              {stats.map((stat) => (
                <div key={stat.type} className={`stat-card ${stat.type}`}>
                  <span className="stat-value">{stat.value}</span>
                  <span className="stat-label">{stat.label}</span>
                </div>
              ))}
            </div>

            {/* Progress Section */}
            <div className="progress-card">
              <div className="progress-header">
                <h3>Implementation Progress</h3>
                <span className="progress-percentage">
                  {Math.round((completedCount / totalCount) * 100)}%
                </span>
              </div>
              <div className="progress-bar-container">
                <div
                  className="progress-bar-fill"
                  style={{ width: `${(completedCount / totalCount) * 100}%` }}
                />
              </div>
              <p className="progress-text">
                {completedCount} of {totalCount} suggestions completed
              </p>
            </div>
          </>
        )}

        {/* Suggestions Tab */}
        {(activeTab === "suggestions" || activeTab === "dashboard") && (
          <>
            {/* Search & Filters */}
            <div className="filters-section">
              <div className="search-box">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
                <input
                  type="text"
                  placeholder="Search by title or component..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  aria-label="Search suggestions"
                />
              </div>
              <div className="filter-group">
                <select value={priorityFilter} onChange={(e) => setPriorityFilter(e.target.value)} aria-label="Filter by priority">
                  <option value="All">All Priorities</option>
                  <option value="High">High</option>
                  <option value="Medium">Medium</option>
                  <option value="Low">Low</option>
                </select>
                <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} aria-label="Filter by status">
                  <option value="All">All Statuses</option>
                  <option value="Approved">Approved</option>
                  <option value="Completed">Completed</option>
                </select>
                <select value={componentFilter} onChange={(e) => setComponentFilter(e.target.value)} aria-label="Filter by component">
                  <option value="All">All Components</option>
                  {components.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Suggestions Cards */}
            <div className="suggestions-grid">
              {filtered.map((s) => {
                const isCompleted = completedIds.includes(s.id);
                return (
                  <div key={s.id} className={`suggestion-card ${isCompleted ? "completed" : ""}`}>
                    <div className="suggestion-header">
                      <span className="suggestion-id">{s.id}</span>
                      <div className="suggestion-badges">
                        <span className={`badge priority-${s.priority.toLowerCase()}`}>{s.priority}</span>
                        <span className={`badge status-${isCompleted ? "completed" : "approved"}`}>
                          {isCompleted ? "Completed" : "Approved"}
                        </span>
                      </div>
                    </div>
                    <h3 className="suggestion-title">{s.title}</h3>
                    <p className="suggestion-desc">{s.description}</p>
                    <div className="suggestion-meta">
                      <span className="meta-component">{s.component}</span>
                      <span className="meta-time">⏱ {s.estimatedTime}</span>
                    </div>
                    <div className="suggestion-actions">
                      <button className="btn-patch" onClick={() => openPatchModal(s)}>View Code Patch</button>
                      <button className="btn-guide" onClick={() => openGuideModal(s)}>Implementation Guide</button>
                      {!isCompleted && (
                        <button className="btn-complete" onClick={() => markCompleted(s.id)}>Mark as Completed</button>
                      )}
                    </div>
                  </div>
                );
              })}
              {filtered.length === 0 && (
                <div className="empty-state">
                  <p>No suggestions match your filters.</p>
                </div>
              )}
            </div>
          </>
        )}

        {/* Activity Tab */}
        {(activeTab === "activity" || activeTab === "dashboard") && (
          <div className="activity-section">
            <h3>Recent Activity</h3>
            <div className="timeline">
              {activities.map((activity, index) => (
                <div key={index} className="timeline-item">
                  <div className="timeline-dot" />
                  <div className="timeline-content">
                    <p className="timeline-action">{activity.action}: <strong>{activity.item}</strong></p>
                    <span className="timeline-time">{activity.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Settings Tab */}
        {activeTab === "settings" && (
          <div className="settings-section">
            <h3>Settings</h3>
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
          </div>
        )}
      </main>

      {patchModal && <CodePatchModal suggestion={patchModal} onClose={() => setPatchModal(null)} />}
      {guideModal && <GuideModal suggestion={guideModal} onClose={() => setGuideModal(null)} />}
    </div>
  );
}

export default DeveloperDashboard;
