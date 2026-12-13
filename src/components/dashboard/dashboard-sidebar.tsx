"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  ShoppingBag,
  UtensilsCrossed,
  PlusCircle,
  ClipboardList,
  CreditCard,
  Users,
  Package,
  UserRound,
  LogOut,
  Pizza,
  Heart,
} from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";

type DashboardRole = "customer" | "vendor" | "admin";

interface DashboardSidebarProps {
  role: DashboardRole;
  onNavigate?: () => void;
}

const sidebarMenus = {
  customer: [
    {
      label: "Overview",
      href: "/customer/dashboard",
      icon: LayoutDashboard,
    },
    {
      label: "My Orders",
      href: "/customer/dashboard/my-orders",
      icon: ShoppingBag,
    },
    {
      label: "Favorites",
      href: "/customer/dashboard/favorites",
      icon: Heart,
    },
    {
      label: "Profile Settings",
      href: "/profile",
      icon: UserRound,
    },
  ],

  vendor: [
    {
      label: "Overview",
      href: "/vendor/dashboard",
      icon: LayoutDashboard,
    },
    {
      label: "My Menu Items",
      href: "/vendor/dashboard/menu",
      icon: UtensilsCrossed,
    },
    {
      label: "Add Menu Item",
      href: "/vendor/add-menu",
      icon: PlusCircle,
    },
    {
      label: "Customer Orders",
      href: "/vendor/dashboard/order",
      icon: ClipboardList,
    },
    {
      label: "Subscription",
      href: "/vendor/dashboard/subscription",
      icon: CreditCard,
    },
    {
      label: "Profile Settings",
      href: "/profile",
      icon: UserRound,
    },
  ],

  admin: [
    {
      label: "Overview",
      href: "/admin/dashboard",
      icon: LayoutDashboard,
    },
    {
      label: "Manage Users",
      href: "/admin/dashboard/users",
      icon: Users,
    },
    {
      label: "Manage Menu Items",
      href: "/admin/dashboard/menu",
      icon: Package,
    },
    {
      label: "Transactions",
      href: "/admin/dashboard/transactions",
      icon: CreditCard,
    },
  ],
};

export default function DashboardSidebar({
  role,
  onNavigate,
}: DashboardSidebarProps) {
  const pathname = usePathname();
  const router = useRouter();

  const menus = sidebarMenus[role];

  const handleLogout = async () => {
    onNavigate?.();

    try {
      const { error } = await authClient.signOut();

      if (error) {
        throw new Error(error.message || "Logout failed.");
      }

      toast.success("Logged out successfully.");
      router.replace("/login");
      router.refresh();
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Logout failed. Please try again.",
      );
    }
  };

  return (
    <aside className="flex h-full w-full flex-col border-r border-[#F0DDE4] bg-white">
      {/* Logo */}
      <Link
        href="/"
        onClick={onNavigate}
        className="flex h-20 items-center gap-3 border-b border-[#F0DDE4] px-6"
      >
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#D70F64] text-white">
          <Pizza size={23} />
        </div>

        <div>
          <h2 className="text-xl font-bold text-[#292126]">PizzaHub</h2>
          <p className="text-xs capitalize text-[#786B72]">{role} dashboard</p>
        </div>
      </Link>

      {/* Navigation */}
      <nav className="flex-1 space-y-2 overflow-y-auto px-4 py-6">
        <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-wider text-[#A1959B]">
          Menu
        </p>

        {menus.map((item) => {
          const Icon = item.icon;

          const isActive =
            pathname === item.href ||
            (item.href !== `/${role}/dashboard` &&
              pathname.startsWith(`${item.href}/`));

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                isActive
                  ? "bg-[#FCE8EF] text-[#D70F64]"
                  : "text-[#786B72] hover:bg-[#FFF7F5] hover:text-[#D70F64]"
              }`}
            >
              <Icon size={19} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Bottom Actions */}
      <div className="border-t border-[#F0DDE4] p-4">
        <Link
          href="/"
          onClick={onNavigate}
          className="mb-2 flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-[#786B72] transition-colors hover:bg-[#FFF7F5] hover:text-[#D70F64]"
        >
          <ShoppingBag size={19} />
          Back to Website
        </Link>

        <button
          type="button"
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-red-500 transition-colors hover:bg-red-50"
        >
          <LogOut size={19} />
          Logout
        </button>
      </div>
    </aside>
  );
}
