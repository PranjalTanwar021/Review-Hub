import { useNavigate } from "react-router";
import "../styles/ErrorPages.css";

function SessionExpired() {
  const navigate = useNavigate();

  return (
    <div className="error-page-container">
      <div className="error-page">
        <div className="error-icon">⏱️</div>
        <h1>Session Expired</h1>
        <p>Your session has timed out for security reasons. Please log in again to continue.</p>
        <button className="error-btn" onClick={() => navigate("/")}>
          Log In Again
        </button>
      </div>
    </div>
  );
}

export default SessionExpired;
