import { useNavigate } from "react-router";
import "../styles/ErrorPages.css";

function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="error-page-container">
      <div className="error-page">
        <div className="error-code">404</div>
        <h1>Page Not Found</h1>
        <p>The page you're looking for doesn't exist or has been moved.</p>
        <button className="error-btn" onClick={() => navigate("/")}>
          Go to Login
        </button>
      </div>
    </div>
  );
}

export default NotFound;
