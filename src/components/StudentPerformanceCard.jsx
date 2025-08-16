import React from "react";
import "./StudentPerformanceCard.css";

const StudentPerformanceCard = () => (
  <div className="student-performance-card">
    <div className="student-performance-title">Overall Student Performance</div>
    <div className="student-performance-meter">
      <svg width="140" height="80" viewBox="0 0 140 80">
        {/* Background semicircle */}
        <path 
          d="M 15 65 A 55 55 0 0 1 125 65" 
          stroke="#e8f5e8" 
          strokeWidth="12" 
          fill="none" 
        />
        {/* Progress semicircle */}
        <path 
          d="M 15 65 A 55 55 0 0 1 125 65" 
          stroke="#ffa726" 
          strokeWidth="12" 
          fill="none" 
          strokeDasharray="173" 
          strokeDashoffset="59"
          strokeLinecap="round"
        />
      </svg>
      <div className="student-performance-value">6.6<span>/10</span></div>
    </div>
  </div>
);

export default StudentPerformanceCard;
