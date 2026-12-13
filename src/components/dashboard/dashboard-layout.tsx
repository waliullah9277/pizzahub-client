"use client";

import type { ReactNode } from "react";
import DashboardSidebar from "./dashboard-sidebar";
import DashboardHeader from "./dashboard-header";

type DashboardRole = "customer" | "vendor" | "admin";

interface DashboardLayoutProps {
  role: DashboardRole;
  title: string;
  description: string;
  children: ReactNode;
}

export default function DashboardLayout({
  role,
  title,
  description,
  children,
}: DashboardLayoutProps) {
  return (
    <div className="bg-[#FFF7F5]">
      <div className="flex min-h-[calc(100vh-76px)]">
        {/* Sidebar */}
        {/* Sticky below the 76px site navbar: stays fixed while the page scrolls */}
        <div className="sticky top-[76px] hidden h-[calc(100vh-76px)] w-64 shrink-0 self-start lg:block">
          <DashboardSidebar role={role} />
        </div>

        {/* Main Content */}
        <div className="flex min-w-0 flex-1 flex-col">
          <DashboardHeader title={title} description={description} />

          <main className="flex-1 p-5 sm:p-8">{children}</main>
        </div>
      </div>
    </div>
  );
}
