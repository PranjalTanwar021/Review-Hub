import "../styles/ErrorPages.css";

function RateLimited() {
  return (
    <div className="error-page-container">
      <div className="error-page">
        <div className="error-code">429</div>
        <h1>Too Many Requests</h1>
        <p>You've made too many requests in a short period. Please wait a moment and try again.</p>
        <button className="error-btn" onClick={() => window.location.reload()}>
          Try Again
        </button>
      </div>
    </div>
  );
}

export default RateLimited;
