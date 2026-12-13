import type { Metadata } from "next";
import type { ReactNode } from "react";
import { requireRole } from "@/lib/require-role";

export const metadata: Metadata = {
  title: "Customer Area",
  description: "Access your PizzaHub customer account.",
  robots: { index: false, follow: false },
};

export default async function CustomerLayout({
  children,
}: {
  children: ReactNode;
}) {
  await requireRole("customer");
  return <>{children}</>;
}
