import React from "react";

function SummaryCard({ title, amount, icon }) {
  return (
    <div className="dashboard-card summary-card">
      <div className="summary-icon">{icon}</div>
      <h3>{title}</h3>
      <h2>{amount}</h2>
    </div>
  );
}

export default SummaryCard;