import React from "react";
import "./Topbar.css";

const Topbar = () => (
  <header className="topbar">
    <input className="topbar-search" type="text" placeholder="Search here" />
    <div className="topbar-profile">
      <span className="topbar-notification">🔔</span>
      <div className="topbar-user">
        <span>Sherry Wolf</span>
        <span className="topbar-role">Tutor</span>
      </div>
      <img 
        className="topbar-avatar" 
        src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=150&h=150&fit=crop&crop=face" 
        alt="Profile" 
      />
    </div>
  </header>
);

export default Topbar;
