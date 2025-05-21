"use client";
import React, { useState } from "react";
import { Sidebar } from "@/components";
import Navbar from "@/modules/Navbar/Navbar";
import ProtectedRoute from "@/components/ProtectedRoute";

export const dynamic = "force-dynamic";

const DashboardLayout = ({ children }: { children: React.ReactNode }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };
  return (
    <div id="modal" className="flex bg-backgroundWhite justify-start h-screen">
      <Sidebar isSidebarOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />
      <div className="flex flex-col grow max-w-screen overflow-x-hidden">
        <Navbar toggleSidebar={toggleSidebar} isSidebarOpen={isSidebarOpen} />
        <ProtectedRoute>
          <div className="grow">{children}</div>
        </ProtectedRoute>
      </div>
    </div>
  );
};

export default DashboardLayout;
