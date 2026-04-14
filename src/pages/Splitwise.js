import React, { useEffect, useState, useCallback } from "react";
import axios from "axios";

function Splitwise() {
  const user = JSON.parse(localStorage.getItem("user"));

  const [splits, setSplits] = useState([]);

  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [people, setPeople] = useState("");
  const [paidBy, setPaidBy] = useState("");

  const fetchData = useCallback(async () => {
    try {
      const res = await axios.get(
        `https://expense-traker-backend.vercel.app/api/splits?userId=${user._id}`
      );

      setSplits(res.data || []);
    } catch (err) {
      console.log("Fetch Error:", err.message);
    }
  }, [user._id]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const addSplit = async () => {
    const totalPeople = Number(people);
    const perHead = Number(amount) / totalPeople;

    const participants = Array.from({ length: totalPeople }).map((_, i) => ({
      name: i === 0 ? "You" : `Friend ${i}`,
      owes: perHead,
      settled: false
    }));

    await axios.post("https://expense-traker-backend.vercel.app/api/splits", {
      title,
      totalAmount: Number(amount),
      paidBy,
      participants,
      userId: user._id   
    });

    setTitle("");
    setAmount("");
    setPeople("");
    setPaidBy("");

    fetchData();
  };

  const settle = async (id) => {
    await axios.delete(`https://expense-traker-backend.vercel.app/api/splits/${id}`);
    fetchData();
  };

  return (
    <div style={styles.container}>

      <h2 style={styles.title}>🤝 Splitwise</h2>

      {/* FORM */}
      <div style={styles.card}>

        <input
          style={styles.input}
          placeholder="Title"
          value={title}
          onChange={e => setTitle(e.target.value)}
        />

        <input
          style={styles.input}
          placeholder="Total Amount"
          value={amount}
          onChange={e => setAmount(e.target.value)}
        />

        <input
          style={styles.input}
          placeholder="Number of People (INCLUDING YOU)"
          value={people}
          onChange={e => setPeople(e.target.value)}
        />

        <input
          style={styles.input}
          placeholder="Who Paid"
          value={paidBy}
          onChange={e => setPaidBy(e.target.value)}
        />

        <button style={styles.button} onClick={addSplit}>
          ➕ Create Split
        </button>

      </div>

      {splits.length === 0 ? (
        <p>No splits found</p>
      ) : (
        splits.map((s) => (
          <div key={s._id} style={styles.card}>

            <h3>📌 {s.title}</h3>
            <p>💰 Total: ₹{s.totalAmount}</p>
            <p>👤 Paid By: {s.paidBy}</p>

            {s.participants.map((p, i) => (
              <div key={i} style={styles.row}>
                <span>{p.name}</span>
                <span>₹{p.owes}</span>
              </div>
            ))}

            <button style={styles.settleBtn} onClick={() => settle(s._id)}>
              Settle My Share
            </button>

          </div>
        ))
      )}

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
    background: "rgba(255,255,255,0.8)",
    padding: "15px",
    borderRadius: "12px",
    marginBottom: "15px"
  },
  input: {
    width: "100%",
    padding: "10px",
    marginBottom: "8px",
    borderRadius: "8px",
    border: "1px solid #ddd"
  },
  button: {
    background: "#22c55e",
    color: "white",
    padding: "10px",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer"
  },
  row: {
    display: "flex",
    justifyContent: "space-between",
    padding: "6px",
    borderBottom: "1px solid #eee"
  },
  settleBtn: {
    marginTop: "10px",
    background: "#3b82f6",
    color: "white",
    padding: "8px",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer"
  }
};

export default Splitwise;