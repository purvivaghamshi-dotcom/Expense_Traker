import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: "",
    email: "",
    password: ""
  });

  const handleRegister = async () => {
    try {
      await axios.post("https://expense-traker-backend.vercel.app/api/auth/register", form);
      alert("Registered Successfully ✅");
      navigate("/login");
    } catch (err) {
      alert("Error in registration ❌");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>

        <h2 style={styles.title}>👋 Create Account</h2>
        <p style={styles.subtitle}>Start managing your expenses</p>

        <input
          style={styles.input}
          placeholder="Name"
          autoComplete="off"
          value={form.name}
          onChange={(e) =>
            setForm({ ...form, username: e.target.value })
          }
        />

        <input
          style={styles.input}
          placeholder="Email"
          autoComplete="off"
          value={form.email}
          onChange={(e) =>
            setForm({ ...form, email: e.target.value })
          }
        />

        <input
          style={styles.input}
          type="password"
          placeholder="Password"
          autoComplete="new-password"
          value={form.password}
          onChange={(e) =>
            setForm({ ...form, password: e.target.value })
          }
        />

        <button style={styles.button} onClick={handleRegister}>
          Register
        </button>

        {/* LOGIN LINK */}
        <button
          style={styles.link}
          onClick={() => navigate("/login")}
        >
          Already have account? Login
        </button>
<button
  style={styles.adminBtn}
  onClick={() => {
    localStorage.setItem(
      "admin",
      JSON.stringify({ role: "admin" })
    );

    navigate("/admin/users");
  }}
>
  🛡️ Admin Panel
</button>
        

      </div>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg,#e0f2fe,#fce7f3,#dcfce7)"
  },

  card: {
    width: "360px",
    padding: "25px",
    borderRadius: "18px",
    background: "rgba(255,255,255,0.9)",
    boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
    textAlign: "center"
  },

  title: {
    fontSize: "22px",
    marginBottom: "5px"
  },

  subtitle: {
    fontSize: "13px",
    color: "#666",
    marginBottom: "15px"
  },

  input: {
    width: "100%",
    padding: "10px",
    margin: "8px 0",
    borderRadius: "10px",
    border: "1px solid #ddd",
    outline: "none"
  },

  button: {
    width: "100%",
    padding: "10px",
    background: "#10b981",
    color: "white",
    border: "none",
    borderRadius: "10px",
    marginTop: "10px",
    cursor: "pointer",
    fontWeight: "bold"
  },

  link: {
    marginTop: "10px",
    background: "transparent",
    border: "none",
    color: "#3b82f6",
    cursor: "pointer"
  },

  adminBtn: {
    width: "100%",
    padding: "10px",
    background: "#f97316",
    color: "white",
    border: "none",
    borderRadius: "10px",
    marginTop: "10px",
    cursor: "pointer",
    fontWeight: "bold"
  }
};

export default Register;