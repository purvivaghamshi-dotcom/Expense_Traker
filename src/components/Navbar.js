import React from "react";
import { FaSearch, FaBell, FaUserCircle } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  return (
    <div className="navbar">
      <h2>Expense Tracker</h2>

      <div className="top-icons">
        <FaSearch />
        <FaBell />
        <FaUserCircle
          style={{ cursor: "pointer" }}
          onClick={() => navigate("/app/profile")}
        />
      </div>
    </div>
  );
}

export default Navbar;