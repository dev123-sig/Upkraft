import React from "react";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import ProfileCard from "./components/ProfileCard";
import StatsCards from "./components/StatsCards";
import ReferAndEarnCard from "./components/ReferAndEarnCard";
import UpcomingLessonsTable from "./components/UpcomingLessonsTable";
import PerformanceCards from "./components/PerformanceCards";
import StudentPerformanceCard from "./components/StudentPerformanceCard";
import FeedbackPendingCard from "./components/FeedbackPendingCard";
import "./Dashboard.css";

const Dashboard = () => {
  return (
    <div className="dashboard-container">
      <Sidebar />
      <div className="dashboard-main">
        <Topbar />
        <div className="dashboard-content">
          <div className="dashboard-row-1">
            <ProfileCard />
            <div className="stats-section">
              <StatsCards />
            </div>
            <div className="right-section">
              <ReferAndEarnCard imageUrl="/refer.png" />
            </div>
          </div>
          <div className="dashboard-row-2">
            <UpcomingLessonsTable />
            <PerformanceCards />
            <FeedbackPendingCard />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
