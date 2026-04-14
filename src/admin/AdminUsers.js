import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function AdminUsers() {
  const [users, setUsers] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      const res = await axios.get("https://expense-traker-backend.vercel.app/api/admin/users");
      setUsers(res.data);
    } catch (err) {
      console.log("API ERROR:", err.message);
    }
  };

  return (
    <div>
      <h2>All Users</h2>

      {users.length === 0 ? (
        <p>No users found</p>
      ) : (
        users.map((u) => (
          <div key={u._id} className="card">
            <p><b>{u.username}</b></p>
            <p>{u.email}</p>

            <button onClick={() => navigate(`/admin/user/${u._id}`)}>
              View Details
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default AdminUsers;