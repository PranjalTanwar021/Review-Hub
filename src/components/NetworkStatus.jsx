import { useState, useEffect } from "react";
import "../styles/ErrorPages.css";

function NetworkStatus() {
  const [isOffline, setIsOffline] = useState(!navigator.onLine);

  useEffect(() => {
    const handleOffline = () => setIsOffline(true);
    const handleOnline = () => setIsOffline(false);

    window.addEventListener("offline", handleOffline);
    window.addEventListener("online", handleOnline);

    return () => {
      window.removeEventListener("offline", handleOffline);
      window.removeEventListener("online", handleOnline);
    };
  }, []);

  if (!isOffline) return null;

  return (
    <div className="error-overlay">
      <div className="error-page">
        <div className="error-icon">📡</div>
        <h1>No Internet Connection</h1>
        <p>It looks like you've lost your internet connection. Please check your network and try again.</p>
        <button className="error-btn" onClick={() => window.location.reload()}>
          Try Again
        </button>
      </div>
    </div>
  );
}

export default NetworkStatus;
