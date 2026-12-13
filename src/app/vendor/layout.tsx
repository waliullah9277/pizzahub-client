import type { ReactNode } from "react";
import { requireRole } from "@/lib/require-role";

export default async function VendorLayout({
  children,
}: {
  children: ReactNode;
}) {
  await requireRole("vendor");

  return <>{children}</>;
}
