import type { ReactNode } from "react";
import { requireUser } from "@/lib/require-role";

export default async function MenuDetailsLayout({
  children,
}: {
  children: ReactNode;
}) {
  await requireUser();

  return <>{children}</>;
}
