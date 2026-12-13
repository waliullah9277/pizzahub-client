import type { Metadata } from "next";
import type { ReactNode } from "react";
import { requireUser } from "@/lib/require-role";

export const metadata: Metadata = {
  title: "Profile Settings",
  description: "Manage your PizzaHub profile information and account settings.",
  robots: { index: false, follow: false },
};

export default async function ProfileLayout({
  children,
}: {
  children: ReactNode;
}) {
  await requireUser();
  return <>{children}</>;
}
