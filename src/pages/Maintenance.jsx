import "../styles/ErrorPages.css";

function Maintenance() {
  return (
    <div className="error-page-container">
      <div className="error-page">
        <div className="error-icon">🔧</div>
        <h1>Under Maintenance</h1>
        <p>We're currently performing scheduled maintenance. We'll be back shortly. Thank you for your patience.</p>
        <button className="error-btn" onClick={() => window.location.reload()}>
          Check Again
        </button>
      </div>
    </div>
  );
}

export default Maintenance;
