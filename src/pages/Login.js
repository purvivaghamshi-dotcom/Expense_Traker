import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: ""
  });

 const handleLogin = async () => {
  try {
    const res = await axios.post(
      "https://expense-traker-backend.vercel.app/api/auth/login",
      form
    );

    const user = res.data.user;

    if (!user) {
      alert("Invalid credentials ❌");
      return;
    }

    localStorage.setItem("user", JSON.stringify(user));

    window.location.href = "/app";

  } catch (err) {
    alert("Login failed ❌");
  }
};
  return (
    <div style={styles.container}>
      <div style={styles.card}>

        <h2 style={styles.title}>🔐 Welcome Back</h2>
        <p style={styles.subtitle}>Login to continue</p>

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

        <button style={styles.button} onClick={handleLogin}>
          Login
        </button>

        <button
          style={styles.link}
          onClick={() => navigate("/")}
        >
          New user? Register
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
    background: "#3b82f6",
    color: "white",
    border: "none",
    borderRadius: "10px",
    marginTop: "10px",
    cursor: "pointer"
  },

  link: {
    marginTop: "10px",
    background: "transparent",
    border: "none",
    color: "#10b981",
    cursor: "pointer"
  }
};

export default Login;