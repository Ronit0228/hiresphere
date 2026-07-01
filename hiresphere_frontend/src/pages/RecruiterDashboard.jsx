// import React from 'react'

import { Outlet } from "react-router-dom";
import RecruiterDashboardSidebar from "../components/recruiterDashboard/RecruiterDashboardSidebar";

const RecruiterDashboard = () => {
  return (
    <div className="flex flex-col sm:flex-row p-5 gap-5 min-h-140 mb-10">
      {/* Sidebar */}
      <div className="w-full sm:w-64 shrink-0">
        <RecruiterDashboardSidebar />
      </div>

      {/* Content */}
      <div className="flex-1 p-5 shadow-lg rounded-2xl">
        <Outlet />
      </div>

    </div>
  )
}

export default RecruiterDashboard;