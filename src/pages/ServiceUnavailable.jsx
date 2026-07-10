import { useNavigate } from "react-router";
import "../styles/ErrorPages.css";

function ServiceUnavailable() {
  const navigate = useNavigate();

  return (
    <div className="error-page-container">
      <div className="error-page">
        <div className="error-code">503</div>
        <h1>Service Unavailable</h1>
        <p>The server is temporarily unable to handle your request. This is usually a temporary condition.</p>
        <div className="error-actions">
          <button className="error-btn" onClick={() => window.location.reload()}>
            Refresh Page
          </button>
          <button className="error-btn-secondary" onClick={() => navigate("/")}>
            Go to Login
          </button>
        </div>
      </div>
    </div>
  );
}

export default ServiceUnavailable;
