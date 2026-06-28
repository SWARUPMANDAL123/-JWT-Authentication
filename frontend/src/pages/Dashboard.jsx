import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/protected/dashboard", { withCredentials: true })
      .then((res) => setUser(res.data.user))
      .catch(() => navigate("/login"));
  }, []);

  const handleLogout = async () => {
    await axios.post("http://localhost:5000/api/auth/logout", {}, { withCredentials: true });
    navigate("/login");
  };

  if (!user) {
    return (
      <div style={styles.loadingPage}>
        <div style={styles.spinner}></div>
        <p style={{ color: "#888", marginTop: 12 }}>Loading dashboard...</p>
      </div>
    );
  }

  return (
    <div style={styles.page}>
      <div style={styles.container}>

        {/* Header */}
        <div style={styles.header}>
          <div>
            <div style={styles.badge}>🔒 Protected Route — JWT Verified</div>
            <h1 style={styles.title}>Dashboard</h1>
          </div>
          <button onClick={handleLogout} style={styles.logoutBtn}>
            Logout →
          </button>
        </div>

        {/* Welcome Card */}
        <div style={styles.welcomeCard}>
          <div style={styles.avatar}>{user.name?.[0]?.toUpperCase()}</div>
          <div>
            <h2 style={styles.userName}>Hello, {user.name}! 👋</h2>
            <p style={styles.userEmail}>{user.email}</p>
            <span style={styles.verifiedBadge}>✅ Authenticated via JWT</span>
          </div>
        </div>

        {/* Info Cards */}
        <div style={styles.grid}>
          <div style={styles.infoCard}>
            <div style={styles.cardIcon}>🛡️</div>
            <h3 style={styles.cardTitle}>JWT Verified</h3>
            <p style={styles.cardText}>
              Your token was verified on the server via httpOnly cookie. No JavaScript can read it.
            </p>
          </div>
          <div style={styles.infoCard}>
            <div style={styles.cardIcon}>🔐</div>
            <h3 style={styles.cardTitle}>bcrypt Hashed</h3>
            <p style={styles.cardText}>
              Your password is securely hashed with bcrypt at saltRounds=12 before storing in MongoDB.
            </p>
          </div>
          <div style={styles.infoCard}>
            <div style={styles.cardIcon}>🚫</div>
            <h3 style={styles.cardTitle}>XSS Protected</h3>
            <p style={styles.cardText}>
              Token lives in httpOnly cookie — immune to XSS attacks. JS cannot access or steal it.
            </p>
          </div>
        </div>

        {/* JWT Payload Box */}
        <div style={styles.tokenBox}>
          <p style={styles.tokenLabel}>📦 JWT Payload (decoded on server):</p>
          <pre style={styles.tokenData}>{JSON.stringify(user, null, 2)}</pre>
        </div>

        {/* Security Note */}
        <div style={styles.securityNote}>
          <p style={styles.noteTitle}>⚠️ Security Note</p>
          <p style={styles.noteText}>
            Never store JWTs in localStorage — it's vulnerable to XSS. Always use httpOnly cookies
            (as done here) or in-memory storage for production apps.
          </p>
        </div>

      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "#0f0f1a",
    padding: "2rem 1rem",
    fontFamily: "'Segoe UI', sans-serif"
  },
  loadingPage: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    height: "100vh",
    background: "#0f0f1a"
  },
  spinner: {
    width: 40,
    height: 40,
    border: "4px solid #333",
    borderTop: "4px solid #6c63ff",
    borderRadius: "50%",
    animation: "spin 0.8s linear infinite"
  },
  container: {
    maxWidth: 820,
    margin: "0 auto"
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: "2rem",
    flexWrap: "wrap",
    gap: 12
  },
  badge: {
    background: "#6c63ff22",
    color: "#6c63ff",
    fontSize: 11,
    fontWeight: 700,
    padding: "4px 12px",
    borderRadius: 20,
    display: "inline-block",
    marginBottom: 10,
    letterSpacing: 1,
    textTransform: "uppercase"
  },
  title: {
    color: "#fff",
    fontSize: 32,
    fontWeight: 800,
    margin: 0
  },
  logoutBtn: {
    padding: "10px 20px",
    background: "transparent",
    color: "#ff6b6b",
    border: "1px solid #ff6b6b44",
    borderRadius: 8,
    cursor: "pointer",
    fontSize: 14,
    fontWeight: 700,
    transition: "all 0.2s"
  },
  welcomeCard: {
    background: "#1a1a2e",
    borderRadius: 16,
    padding: "1.5rem",
    display: "flex",
    alignItems: "center",
    gap: 16,
    marginBottom: "1.5rem",
    border: "1px solid #6c63ff33"
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: "50%",
    background: "linear-gradient(135deg, #6c63ff, #a855f7)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 24,
    fontWeight: 800,
    color: "#fff",
    flexShrink: 0
  },
  userName: {
    color: "#fff",
    fontSize: 20,
    fontWeight: 800,
    margin: "0 0 4px"
  },
  userEmail: {
    color: "#888",
    fontSize: 13,
    margin: "0 0 8px"
  },
  verifiedBadge: {
    background: "#00ff8818",
    color: "#00ff88",
    fontSize: 11,
    fontWeight: 700,
    padding: "3px 10px",
    borderRadius: 20
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: 16,
    marginBottom: "1.5rem"
  },
  infoCard: {
    background: "#1a1a2e",
    borderRadius: 12,
    padding: "1.3rem",
    border: "1px solid #ffffff0a"
  },
  cardIcon: {
    fontSize: 30,
    marginBottom: 12
  },
  cardTitle: {
    color: "#fff",
    fontSize: 15,
    fontWeight: 700,
    margin: "0 0 8px"
  },
  cardText: {
    color: "#777",
    fontSize: 13,
    margin: 0,
    lineHeight: 1.7
  },
  tokenBox: {
    background: "#1a1a2e",
    borderRadius: 12,
    padding: "1.3rem",
    border: "1px solid #6c63ff22",
    marginBottom: "1.5rem"
  },
  tokenLabel: {
    color: "#6c63ff",
    fontSize: 13,
    fontWeight: 700,
    marginBottom: 12
  },
  tokenData: {
    color: "#a8ff78",
    fontSize: 13,
    background: "#0f0f1a",
    padding: "1rem",
    borderRadius: 8,
    overflow: "auto",
    margin: 0,
    lineHeight: 1.6
  },
  securityNote: {
    background: "#ff6b1a11",
    border: "1px solid #ff6b1a33",
    borderRadius: 12,
    padding: "1.2rem"
  },
  noteTitle: {
    color: "#ff9a3c",
    fontWeight: 700,
    fontSize: 14,
    marginBottom: 6
  },
  noteText: {
    color: "#888",
    fontSize: 13,
    lineHeight: 1.7,
    margin: 0
  }
};
