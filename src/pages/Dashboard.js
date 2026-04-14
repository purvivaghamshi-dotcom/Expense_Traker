import React, { useEffect, useState, useCallback } from "react";
import axios from "axios";

function Dashboard() {
  const user = JSON.parse(localStorage.getItem("user"));

  const [balance, setBalance] = useState(0);
  const [transactions, setTransactions] = useState([]);
  const [budgets, setBudgets] = useState([]);
  const [splits, setSplits] = useState([]);

  const fetchAll = useCallback(async () => {
    try {
      const bal = await axios.get(
        `https://expense-traker-backend.vercel.app/api/balance?userId=${user._id}`
      );

      const txn = await axios.get(
        `https://expense-traker-backend.vercel.app/api/transactions?userId=${user._id}`
      );

      const bud = await axios.get(
        `https://expense-traker-backend.vercel.app/api/budgets?userId=${user._id}`
      );

      const split = await axios.get(
        `https://expense-traker-backend.vercel.app/api/splits?userId=${user._id}`
      );

      setBalance(bal.data?.amount || 0);
      setTransactions(txn.data || []);
      setBudgets(bud.data || []);
      setSplits(split.data || []);

    } catch (err) {
      console.log("Dashboard fetch error:", err);
    }
  }, [user._id]);

  useEffect(() => {
    fetchAll();
  }, [fetchAll]);

  return (
    <div style={styles.container}>

      <h1 style={styles.title}>💰 Finance Dashboard</h1>

      <div style={styles.card}>
        <h2>💵 Balance</h2>
        <h1>₹ {balance}</h1>
      </div>

      <div style={styles.card}>
        <h2>🧾 Transactions</h2>
        {transactions.map(t => (
          <div key={t._id}>
            {t.title} - ₹{t.amount}
          </div>
        ))}
      </div>

      <div style={styles.card}>
        <h2>💳 Budgets</h2>
        {budgets.map(b => (
          <div key={b._id}>
            {b.category} - ₹{b.limit}
          </div>
        ))}
      </div>

      <div style={styles.card}>
        <h2>🤝 Splitwise</h2>

        {splits.length === 0 ? (
          <p>No splits</p>
        ) : (
          splits.map((s) => {

            const me = user._id;

            const participants = s.participants || [];
            const total = s.totalAmount || s.amount || 0;
            const paidBy = s.paidBy || "Unknown";

            return (
              <div key={s._id} style={styles.splitCard}>

                <h3>📌 {s.title || "No Title"}</h3>
                <p>💰 Total: ₹{total}</p>

                <p>
                  👤 Paid By:{" "}
                  <b style={{ color: paidBy === me ? "green" : "red" }}>
                    {paidBy === me ? "You" : paidBy}
                  </b>
                </p>

                {participants.map((p, i) => (
                  <div
                    key={i}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      padding: "8px",
                      marginTop: "5px",
                      borderRadius: "8px",
                      background:
                        p.userId === me
                          ? "#dbeafe"
                          : p.settled
                          ? "#dcfce7"
                          : "#fee2e2"
                    }}
                  >
                    <span>
                      {p.userId === me ? "🧍 You" : p.name || "Friend"}
                    </span>

                    <span>
                      ₹{p.owes || 0} {p.settled ? "✔ Paid" : "× Owe"}
                    </span>
                  </div>
                ))}

              </div>
            );
          })
        )}
      </div>

    </div>
  );
}

const styles = {
  container: {
    padding: "20px",
    minHeight: "100vh",
    background: "linear-gradient(135deg, #fce7f3, #e0f2fe, #dcfce7)",
    fontFamily: "Arial"
  },

  title: {
    textAlign: "center",
    marginBottom: "20px"
  },

  card: {
    background: "rgba(255,255,255,0.75)",
    padding: "15px",
    borderRadius: "15px",
    marginBottom: "15px"
  },

  splitCard: {
    background: "white",
    padding: "10px",
    marginTop: "10px",
    borderRadius: "10px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
  }
};

export default Dashboard;