import React, { useEffect, useState, useCallback } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

function AdminUserDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);

      const res = await axios.get(
        `https://expense-traker-backend.vercel.app/api/admin/user/${id}`
      );

      setData(res.data);
      setLoading(false);
    } catch (err) {
      console.log(err);
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchData();

    const interval = setInterval(() => {
      fetchData();
    }, 5000);

    return () => clearInterval(interval);
  }, [fetchData]);

  const deleteProfile = async () => {
    try {
      const confirmDelete = window.confirm(
        "Delete this profile from everywhere?"
      );

      if (!confirmDelete) return;

      await axios.delete(
        `https://expense-traker-backend.vercel.app/admin/user/${id}`
      );

      alert("Profile deleted successfully ✅");

      navigate("/admin/users");
    } catch (err) {
      console.log(err);
      alert("Delete failed ❌");
    }
  };

  if (loading) return <h2>Loading...</h2>;

  return (
    <div style={styles.content}>
      <h1 style={styles.title}>👤 User Details</h1>

      {/* ✅ DELETE BUTTON */}
      <button
        style={styles.deleteBtn}
        onClick={deleteProfile}
      >
        🗑 Delete Profile
      </button>

      <div style={styles.card}>
        <h3>👤 User Info</h3>
        <p><b>Name:</b> {data?.user?.username}</p>
        <p><b>Email:</b> {data?.user?.email}</p>
      </div>

      <div style={styles.card}>
        <h3>💰 Balance</h3>
        <h2>₹ {data?.balance?.amount || 0}</h2>
      </div>

      <div style={styles.card}>
        <h3>🧾 Transactions</h3>
        {data?.transactions?.length > 0 ? (
          data.transactions.map((t) => (
            <div key={t._id} style={styles.row}>
              {t.title} - ₹{t.amount}
            </div>
          ))
        ) : (
          <p>No transactions</p>
        )}
      </div>

      <div style={styles.card}>
        <h3>💳 Budgets</h3>
        {data?.budgets?.length > 0 ? (
          data.budgets.map((b) => (
            <div key={b._id} style={styles.row}>
              {b.category} - ₹{b.limit}
            </div>
          ))
        ) : (
          <p>No budgets</p>
        )}
      </div>

      <div style={styles.card}>
        <h3>🤝 Splitwise</h3>
        {data?.splits?.length > 0 ? (
          data.splits.map((s) => (
            <div key={s._id} style={styles.row}>
              {s.title} - ₹{s.totalAmount}
            </div>
          ))
        ) : (
          <p>No splits</p>
        )}
      </div>
    </div>
  );
}

const styles = {
  content: {
    flex: 1,
    padding: "20px"
  },

  title: {
    marginBottom: "20px"
  },

  deleteBtn: {
    background: "#ef4444",
    color: "white",
    border: "none",
    padding: "10px 15px",
    borderRadius: "10px",
    cursor: "pointer",
    fontWeight: "bold",
    marginBottom: "15px"
  },

  card: {
    background: "white",
    padding: "15px",
    marginBottom: "15px",
    borderRadius: "12px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.08)"
  },

  row: {
    padding: "8px 0",
    borderBottom: "1px solid #eee"
  }
};

export default AdminUserDetail;