import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

export default function Signup() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);
    try {
      await axios.post("http://localhost:5000/api/auth/signup", form, {
        withCredentials: true
      });
      setSuccess("Account created! Redirecting to login...");
      setTimeout(() => navigate("/login"), 1500);
    } catch (err) {
      setError(err.response?.data?.message || "Signup failed. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <div style={styles.badge}>Task 3 — JWT Auth</div>
        <h2 style={styles.title}>Create Account</h2>
        <p style={styles.sub}>Sign up to access protected routes</p>

        {error && <div style={styles.error}>⚠️ {error}</div>}
        {success && <div style={styles.successBox}>✅ {success}</div>}

        <form onSubmit={handleSubmit}>
          <div style={styles.field}>
            <label style={styles.label}>Full Name</label>
            <input
              name="name"
              type="text"
              placeholder="John Doe"
              value={form.name}
              onChange={handleChange}
              style={styles.input}
              required
            />
          </div>
          <div style={styles.field}>
            <label style={styles.label}>Email</label>
            <input
              name="email"
              type="email"
              placeholder="john@example.com"
              value={form.email}
              onChange={handleChange}
              style={styles.input}
              required
            />
          </div>
          <div style={styles.field}>
            <label style={styles.label}>Password</label>
            <input
              name="password"
              type="password"
              placeholder="Min. 6 characters"
              value={form.password}
              onChange={handleChange}
              style={styles.input}
              required
              minLength={6}
            />
          </div>
          <button type="submit" style={styles.btn} disabled={loading}>
            {loading ? "Creating account..." : "Sign Up →"}
          </button>
        </form>

        <p style={styles.switchText}>
          Already have an account?{" "}
          <Link to="/login" style={styles.link}>Login</Link>
        </p>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "#0f0f1a",
    fontFamily: "'Segoe UI', sans-serif",
    padding: "1rem"
  },
  card: {
    background: "#1a1a2e",
    borderRadius: 16,
    padding: "2.5rem",
    width: "100%",
    maxWidth: 420,
    boxShadow: "0 0 60px rgba(108,99,255,0.15)",
    border: "1px solid #ffffff0a"
  },
  badge: {
    background: "#6c63ff22",
    color: "#6c63ff",
    fontSize: 11,
    fontWeight: 700,
    padding: "4px 12px",
    borderRadius: 20,
    display: "inline-block",
    marginBottom: 20,
    letterSpacing: 1,
    textTransform: "uppercase"
  },
  title: {
    color: "#fff",
    fontSize: 26,
    fontWeight: 800,
    margin: "0 0 6px"
  },
  sub: {
    color: "#666",
    fontSize: 14,
    marginBottom: 28
  },
  error: {
    background: "#ff4d4d18",
    color: "#ff6b6b",
    border: "1px solid #ff4d4d33",
    padding: "10px 14px",
    borderRadius: 8,
    marginBottom: 16,
    fontSize: 13
  },
  successBox: {
    background: "#00ff8818",
    color: "#00ff88",
    border: "1px solid #00ff8833",
    padding: "10px 14px",
    borderRadius: 8,
    marginBottom: 16,
    fontSize: 13
  },
  field: {
    marginBottom: 18
  },
  label: {
    color: "#aaa",
    fontSize: 12,
    fontWeight: 600,
    display: "block",
    marginBottom: 6,
    textTransform: "uppercase",
    letterSpacing: 0.5
  },
  input: {
    width: "100%",
    padding: "12px 14px",
    borderRadius: 8,
    border: "1px solid #2a2a3e",
    background: "#0f0f1a",
    color: "#fff",
    fontSize: 14,
    outline: "none",
    boxSizing: "border-box",
    transition: "border 0.2s"
  },
  btn: {
    width: "100%",
    padding: "13px",
    borderRadius: 8,
    background: "linear-gradient(135deg, #6c63ff, #a855f7)",
    color: "#fff",
    fontSize: 15,
    fontWeight: 700,
    border: "none",
    cursor: "pointer",
    marginTop: 8,
    transition: "opacity 0.2s",
    letterSpacing: 0.5
  },
  switchText: {
    color: "#666",
    fontSize: 13,
    textAlign: "center",
    marginTop: 24
  },
  link: {
    color: "#6c63ff",
    textDecoration: "none",
    fontWeight: 700
  }
};
