"use client";

import { useSession } from "@/lib/auth-client";
import { UserRound } from "lucide-react";
import PremiumBadge from "@/components/shared/premium-badge";

interface DashboardHeaderProps {
  title: string;
  description: string;
}

export default function DashboardHeader({
  title,
  description,
}: DashboardHeaderProps) {
  const { data: session, isPending } = useSession();

  const user = session?.user;

  return (
    <header className="flex min-h-20 flex-col justify-between gap-4 border-b border-[#F0DDE4] bg-white px-5 py-4 sm:flex-row sm:items-center sm:px-8">
      {/* Page Information */}
      <div>
        <h1 className="text-xl font-bold text-[#292126] sm:text-2xl">
          {title}
        </h1>

        <p className="mt-1 text-sm text-[#786B72]">{description}</p>
      </div>

      {/* User Information */}
      <div className="flex items-center gap-3">
        {isPending ? (
          <div className="h-10 w-10 animate-pulse rounded-full bg-[#F5EDEF]" />
        ) : (
          <>
            <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full bg-[#FCE8EF]">
              {user?.image ? (
                <img
                  src={user.image}
                  alt={user.name || "User"}
                  className="h-full w-full object-cover"
                />
              ) : (
                <UserRound size={21} className="text-[#D70F64]" />
              )}
            </div>

            <div>
              <p className="text-sm font-semibold text-[#292126]">
                {user?.name || "User"}
              </p>

              <p className="flex items-center gap-2 text-xs capitalize text-[#786B72]">
                {user?.role || "Customer"}
                {user?.role === "vendor" &&
                  user?.subscriptionPlan === "premium" && <PremiumBadge />}
              </p>
            </div>
          </>
        )}
      </div>
    </header>
  );
}
