"use client";

import { useState } from "react";
import { Sidebar } from "@/components/Dashboard/Sidebar";
import Navbar from "@/components/Dashboard/Navbar";
import { StatCard } from "@/components/Dashboard/StatCard";
import Charts from "@/components/Dashboard/Charts";
import RecentOrders from "@/components/Dashboard/RecentOrders";

export default function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen bg-gray-100 dark:bg-gray-900">
      {/* Sidebar */}
      <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-y-auto transition-all duration-300">
        {/* Navbar */}
        <Navbar toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />

        {/* Stats Cards */}
        <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          <StatCard title="Total Users" value="1,245" />
          <StatCard title="Revenue" value="$12,340" />
          <StatCard title="Orders" value="320" />
        </div>

        {/* Charts stacked above Recent Orders */}
        <div className="p-6 flex flex-col gap-6">
          <Charts />
          <RecentOrders />
        </div>
      </div>
    </div>
  );
}