import React, { useEffect, useState, useCallback } from "react";
import axios from "axios";

function Transactions() {
  const user = JSON.parse(localStorage.getItem("user"));

  const [data, setData] = useState([]);
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("expense");

  const fetchData = useCallback(async () => {
    const res = await axios.get(
      `https://expense-traker-backend.vercel.app/api/transactions?userId=${user._id}`
    );
    setData(res.data);
  }, [user._id]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const addTxn = async () => {
    await axios.post("https://expense-traker-backend.vercel.app/api/transactions", {
      title,
      amount: Number(amount),
      type,
      userId: user._id
    });

    setTitle("");
    setAmount("");
    fetchData();
  };

  const deleteTxn = async (id) => {
    await axios.delete(`https://expense-traker-backend.vercel.app/api/transactions/${id}`);
    fetchData();
  };

  return (
    <div>
      <h2>🧾 Transactions</h2>

      <input placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} />
      <input placeholder="Amount" value={amount} onChange={e => setAmount(e.target.value)} />

      <select value={type} onChange={e => setType(e.target.value)}>
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </select>

      <button onClick={addTxn}>Add</button>

      {data.map(t => (
        <div key={t._id}>
          {t.title} - ₹{t.amount}
          <button onClick={() => deleteTxn(t._id)}>×</button>
        </div>
      ))}
    </div>
  );
}

export default Transactions;