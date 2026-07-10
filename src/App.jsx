import { Routes, Route } from "react-router";
import Login from "./pages/Login";
import DeveloperDashboard from "./pages/DeveloperDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import Settings from "./pages/Settings";
import NotFound from "./pages/NotFound";
import Unauthorized from "./pages/Unauthorized";
import ServerError from "./pages/ServerError";
import SessionExpired from "./pages/SessionExpired";
import Maintenance from "./pages/Maintenance";
import ServiceUnavailable from "./pages/ServiceUnavailable";
import Timeout from "./pages/Timeout";
import RateLimited from "./pages/RateLimited";
import ProtectedRoute from "./components/ProtectedRoute";
import NetworkStatus from "./components/NetworkStatus";

function App() {
  return (
    <>
      <NetworkStatus />
      <Routes>
        <Route path="/" element={<Login />} />
        <Route
          path="/developer"
          element={
            <ProtectedRoute role="developer">
              <DeveloperDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin"
          element={
            <ProtectedRoute role="admin">
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/settings"
          element={
            <ProtectedRoute role="admin">
              <Settings />
            </ProtectedRoute>
          }
        />
        <Route path="/unauthorized" element={<Unauthorized />} />
        <Route path="/error" element={<ServerError />} />
        <Route path="/session-expired" element={<SessionExpired />} />
        <Route path="/maintenance" element={<Maintenance />} />
        <Route path="/service-unavailable" element={<ServiceUnavailable />} />
        <Route path="/timeout" element={<Timeout />} />
        <Route path="/rate-limited" element={<RateLimited />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

export default App;
