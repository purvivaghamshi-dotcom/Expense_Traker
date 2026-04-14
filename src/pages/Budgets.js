import React, { useEffect, useState, useCallback } from "react";
import axios from "axios";

function Budgets() {
  const user = JSON.parse(localStorage.getItem("user"));

  const [data, setData] = useState([]);
  const [category, setCategory] = useState("");
  const [limit, setLimit] = useState("");

  const fetchData = useCallback(async () => {
    const res = await axios.get(
      `https://expense-traker-backend.vercel.app/api/budgets?userId=${user._id}`
    );
    setData(res.data);
  }, [user._id]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const addBudget = async () => {
    await axios.post("https://expense-traker-backend.vercel.app/api/budgets", {
      category,
      limit: Number(limit),
      userId: user._id
    });

    setCategory("");
    setLimit("");
    fetchData();
  };

  const deleteBudget = async (id) => {
    await axios.delete(`https://expense-traker-backend.vercel.app/api/budgets/${id}`);
    fetchData();
  };

  return (
    <div>
      <h2>💳 Budgets</h2>

      <input placeholder="Category" value={category} onChange={e => setCategory(e.target.value)} />
      <input placeholder="Limit" value={limit} onChange={e => setLimit(e.target.value)} />

      <button onClick={addBudget}>Add Budget</button>

      {data.map(b => (
        <div key={b._id}>
          {b.category} - ₹{b.limit}
          <button onClick={() => deleteBudget(b._id)}>×</button>
        </div>
      ))}
    </div>
  );
}

export default Budgets;