import React from "react";
import "./ProfileCard.css";

const ProfileCard = () => (
  <div className="profile-card">
    <div className="profile-header">
      <span className="profile-label">Profile</span>
    </div>
    <div className="profile-content">
      <div className="profile-left">
        <div className="profile-avatar">
          <img 
            src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=120&h=120&fit=crop&crop=face&auto=format" 
            alt="Sherry Wolf" 
          />
          <div className="profile-badge">📷</div>
        </div>
        <div className="profile-info">
          <h3>Sherry Wolf</h3>
          <p>Piano Tutor</p>
        </div>
      </div>

      <div className="profile-right">
        <div className="profile-stats">
          <div className="stat-item">
            <span className="stat-icon">👥</span>
            <span className="stat-text">Students</span>
            <span className="stat-number">30</span>
          </div>
          <div className="stat-item">
            <span className="stat-icon">📚</span>
            <span className="stat-text">Course</span>
            <span className="stat-number">6</span>
          </div>
          <div className="stat-item">
            <span className="stat-icon">🎁</span>
            <span className="stat-text">Reward</span>
            <span className="stat-number">3</span>
          </div>
        </div>
      </div>
    </div>
  </div>
);

export default ProfileCard;
