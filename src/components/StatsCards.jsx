import React from "react";
import "./StatsCards.css";

const stats = [
  { label: "Total Active Students", value: "30" },
  { label: "Total Active Students", value: "30" },
  { label: "Assignment Completion Rate", value: "15%" },
  { label: "Assignment Completion Rate", value: "15%" },
  { label: "Tutor CSAT Score", value: "80%" },
  { label: "Tutor CSAT Score", value: "80%" },
];

const StatsCards = () => (
  <div className="stats-cards">
    {stats.map((stat, i) => (
      <div className="stat-card" key={i}>
        <div className="stat-value">{stat.value}</div>
        <div className="stat-label">{stat.label}</div>
      </div>
    ))}
  </div>
);

export default StatsCards;
