import type { Metadata } from "next";
import type { ReactNode } from "react";
import { requireRole } from "@/lib/require-role";

export const metadata: Metadata = {
  title: "Vendor Area",
  description: "Manage your restaurant and menu on PizzaHub.",
  robots: { index: false, follow: false },
};

export default async function VendorLayout({
  children,
}: {
  children: ReactNode;
}) {
  await requireRole("vendor");
  return <>{children}</>;
}
