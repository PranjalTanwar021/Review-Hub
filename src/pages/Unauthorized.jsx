import { useNavigate } from "react-router";
import "../styles/ErrorPages.css";

function Unauthorized() {
  const navigate = useNavigate();

  return (
    <div className="error-page-container">
      <div className="error-page">
        <div className="error-code">403</div>
        <h1>Access Denied</h1>
        <p>You don't have permission to access this page. Please log in with the correct credentials.</p>
        <button className="error-btn" onClick={() => navigate("/")}>
          Go to Login
        </button>
      </div>
    </div>
  );
}

export default Unauthorized;
