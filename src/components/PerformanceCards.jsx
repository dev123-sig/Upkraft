import React from "react";
import "./PerformanceCards.css";

const PerformanceCards = () => (
  <div className="performance-card">
    <div className="performance-item">
      <div className="performance-title">
        <div>Overall Course</div>
        <div>Performance</div>
      </div>
      <div className="performance-meter">
        <svg width="160" height="90" viewBox="0 0 160 90">
          {/* Background semicircle */}
          <path 
            d="M 15 75 A 65 65 0 0 1 145 75" 
            stroke="#e8f5e8" 
            strokeWidth="14" 
            fill="none" 
          />
          {/* Progress semicircle */}
          <path 
            d="M 15 75 A 65 65 0 0 1 145 75" 
            stroke="#ffa726" 
            strokeWidth="14" 
            fill="none" 
            strokeDasharray="204" 
            strokeDashoffset="51"
            strokeLinecap="round"
          />
        </svg>
        <div className="performance-value">7.6<span>/10</span></div>
      </div>
    </div>
    
    <div className="performance-item">
      <div className="performance-title">
        <div>Overall Student</div>
        <div>Performance</div>
      </div>
      <div className="performance-meter">
        <svg width="160" height="90" viewBox="0 0 160 90">
          {/* Background semicircle */}
          <path 
            d="M 15 75 A 65 65 0 0 1 145 75" 
            stroke="#e8f5e8" 
            strokeWidth="14" 
            fill="none" 
          />
          {/* Progress semicircle */}
          <path 
            d="M 15 75 A 65 65 0 0 1 145 75" 
            stroke="#ffa726" 
            strokeWidth="14" 
            fill="none" 
            strokeDasharray="204" 
            strokeDashoffset="69"
            strokeLinecap="round"
          />
        </svg>
        <div className="performance-value">6.6<span>/10</span></div>
      </div>
    </div>
  </div>
);

export default PerformanceCards;
