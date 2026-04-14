import React from "react";
import { NavLink } from "react-router-dom";
import {
  
  FaThLarge,
  FaExchangeAlt,
  FaMoneyCheckAlt,
  FaUserFriends,
} from "react-icons/fa";

function Sidebar() {
  return (
    <div className="sidebar">
      <h2>Expense</h2>

      <NavLink to="/app" end className="menu-item">
        <FaThLarge /> Dashboard
      </NavLink>

      <NavLink to="/app/transactions" className="menu-item">
        <FaExchangeAlt /> Transactions
      </NavLink>

      <NavLink to="/app/budgets" className="menu-item">
        <FaMoneyCheckAlt /> Budgets
      </NavLink>

      <NavLink to="/app/splitwise" className="menu-item">
        <FaUserFriends /> Splitwise
      </NavLink>
    </div>
  );
}

export default Sidebar;