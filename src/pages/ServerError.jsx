import { useNavigate } from "react-router";
import "../styles/ErrorPages.css";

function ServerError() {
  const navigate = useNavigate();

  return (
    <div className="error-page-container">
      <div className="error-page">
        <div className="error-code">500</div>
        <h1>Something Went Wrong</h1>
        <p>We're experiencing technical difficulties. Please try again later.</p>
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

export default ServerError;
