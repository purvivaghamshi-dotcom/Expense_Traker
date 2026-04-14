import React from "react";
import { Outlet, useNavigate } from "react-router-dom";

function AdminLayout() {
  const navigate = useNavigate();

  return (
    <div style={styles.container}>
      <div style={styles.sidebar}>
        <h2 style={styles.heading}>🛡️ Admin Panel</h2>

        <div
          style={styles.menuCard}
          onClick={() => navigate("/admin/users")}
        >
          👥 Users
        </div>

        <div
          style={styles.registerCard}
          onClick={() => navigate("/")}
        >
          🏠 Go to Register Page
        </div>
      </div>

      <div style={styles.content}>
        <Outlet />
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    minHeight: "100vh"
  },

  sidebar: {
    width: "250px",
    background: "white",
    padding: "20px",
    boxShadow: "2px 0 10px rgba(0,0,0,0.08)"
  },

  heading: {
    marginBottom: "25px",
    fontSize: "22px"
  },

  menuCard: {
    padding: "14px",
    borderRadius: "14px",
    background: "#dbeafe",
    marginBottom: "15px",
    cursor: "pointer",
    fontWeight: "bold"
  },

  registerCard: {
    padding: "14px",
    borderRadius: "14px",
    background: "#dcfce7",
    cursor: "pointer",
    fontWeight: "bold"
  },

  content: {
    flex: 1,
    padding: "20px"
  }
};

export default AdminLayout;