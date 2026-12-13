import type { Metadata } from "next";
import type { ReactNode } from "react";
import { requireRole } from "@/lib/require-role";

export const metadata: Metadata = {
  title: "Admin Dashboard",
  description: "Manage PizzaHub users, menu submissions, and transactions.",
  robots: { index: false, follow: false },
};

export default async function AdminLayout({
  children,
}: {
  children: ReactNode;
}) {
  await requireRole("admin");
  return <>{children}</>;
}
