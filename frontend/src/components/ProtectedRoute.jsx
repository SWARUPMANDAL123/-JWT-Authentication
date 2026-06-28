import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import axios from "axios";

function ProtectedRoute({ children }) {
  const [authStatus, setAuthStatus] = useState("loading");

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/auth/me", { withCredentials: true })
      .then(() => setAuthStatus("auth"))
      .catch(() => setAuthStatus("unauth"));
  }, []);

  if (authStatus === "loading") {
    return (
      <div style={styles.page}>
        <div style={styles.spinner}></div>
        <p style={styles.text}>Checking authentication...</p>
      </div>
    );
  }

  if (authStatus === "unauth") {
    return <Navigate to="/login" replace />;
  }

  return children;
}

const styles = {
  page: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    height: "100vh",
    background: "#0f0f1a",
    color: "#fff",
    gap: 16
  },
  spinner: {
    width: 40,
    height: 40,
    border: "4px solid #333",
    borderTop: "4px solid #6c63ff",
    borderRadius: "50%",
    animation: "spin 0.8s linear infinite"
  },
  text: {
    color: "#888",
    fontSize: 14
  }
};

export default ProtectedRoute;
