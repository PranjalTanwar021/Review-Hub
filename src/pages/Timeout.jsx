import "../styles/ErrorPages.css";

function Timeout() {
  return (
    <div className="error-page-container">
      <div className="error-page">
        <div className="error-code">408</div>
        <h1>Request Timeout</h1>
        <p>The server took too long to respond. This might be due to a slow connection or heavy load.</p>
        <button className="error-btn" onClick={() => window.location.reload()}>
          Try Again
        </button>
      </div>
    </div>
  );
}

export default Timeout;
