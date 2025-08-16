import React from "react";
import "./ReferAndEarnCard.css";

const ReferAndEarnCard = ({ imageUrl }) => {
  // use passed imageUrl, otherwise use the app public asset
  const src = imageUrl || "/refer.png";

  return (
    <div className="refer-card">
      <div className="refer-top-image">
        <img src={src} alt="Refer and Earn" />
      </div>

      <div className="refer-content">
        <h4>Refer and Earn</h4>
        <p>Invite friends and earn exclusive rewards for every successful referral.</p>
        <button className="refer-btn">
          Refer Now
          <span className="refer-arrow">→</span>
        </button>
      </div>
    </div>
  );
};

export default ReferAndEarnCard;
