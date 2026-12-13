"use client";

import { useState } from "react";
import type { ReactNode } from "react";
import { Menu } from "lucide-react";

import DashboardSidebar from "./dashboard-sidebar";
import DashboardHeader from "./dashboard-header";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
} from "@/components/ui/sheet";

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
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="bg-[#FFF7F5]">
      <div className="flex min-h-[calc(100vh-76px)]">
        {/* Desktop Sidebar: sticky below the 76px site navbar */}
        <div className="sticky top-[76px] hidden h-[calc(100vh-76px)] w-64 shrink-0 self-start lg:block">
          <DashboardSidebar role={role} />
        </div>

        {/* Main Content */}
        <div className="flex min-w-0 flex-1 flex-col">
          {/* Mobile / Tablet Menu Bar */}
          <div className="sticky top-[76px] z-30 flex items-center gap-3 border-b border-[#F0DDE4] bg-white px-4 py-3 sm:px-8 lg:hidden">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open dashboard menu"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#F0DDE4] text-[#292126] transition-colors hover:border-[#D70F64] hover:text-[#D70F64]"
            >
              <Menu size={20} />
            </button>

            <span className="text-sm font-semibold capitalize text-[#292126]">
              {role} Dashboard
            </span>
          </div>

          <DashboardHeader title={title} description={description} />

          <main className="flex-1 p-5 sm:p-8">{children}</main>
        </div>
      </div>

      {/* Mobile / Tablet Sidebar Drawer */}
      <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
        <SheetContent
          side="left"
          showCloseButton={false}
          className="w-72 max-w-[85vw] gap-0 p-0 sm:max-w-72"
        >
          <SheetTitle className="sr-only">Dashboard navigation</SheetTitle>
          <SheetDescription className="sr-only">
            Navigate between your dashboard pages
          </SheetDescription>

          <DashboardSidebar
            role={role}
            onNavigate={() => setMobileMenuOpen(false)}
          />
        </SheetContent>
      </Sheet>
    </div>
  );
}
