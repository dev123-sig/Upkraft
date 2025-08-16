import React from "react";
import "./Sidebar.css";

const Sidebar = () => (
  <aside className="sidebar">
    <div className="sidebar-logo">UPKRAFT</div>
    <nav className="sidebar-nav">
      <a href="#" className="active">🏠 Home</a>
      <a href="#">👥 My Students</a>
      <a href="#">📚 My Courses</a>
      <a href="#">📅 Calendar</a>
      <a href="#">📋 Assignment</a>
      <a href="#">🎵 Music Library</a>
      <a href="#">🎹 Practice Studio</a>
      <a href="#">💰 Payment Summary</a>
      <a href="#">💝 Refer & Earn</a>
      <a href="#">⚙️ Settings</a>
    </nav>
    <button className="sidebar-logout">Logout</button>
  </aside>
);

export default Sidebar;
