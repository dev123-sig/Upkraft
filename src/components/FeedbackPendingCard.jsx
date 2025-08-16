import React from "react";
import "./FeedbackPendingCard.css";

const FeedbackPendingCard = () => (
  <div className="feedback-card">
    <div className="feedback-title">Feedback Pending</div>
    <div className="feedback-circle">
      <svg width="140" height="140">
        <circle 
          cx="70" 
          cy="70" 
          r="60" 
          stroke="#ffebee" 
          strokeWidth="10" 
          fill="none" 
        />
        <circle 
          cx="70" 
          cy="70" 
          r="60" 
          stroke="#f44336" 
          strokeWidth="10" 
          fill="none" 
          strokeDasharray="377" 
          strokeDashoffset="188"
          strokeLinecap="round"
        />
      </svg>
      <div className="feedback-count">12</div>
      <div className="feedback-label">Feedback Pending</div>
    </div>
    <button className="feedback-btn">Give Feedback →</button>
  </div>
);

export default FeedbackPendingCard;
