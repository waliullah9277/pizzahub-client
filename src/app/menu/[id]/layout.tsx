import type { Metadata } from "next";
import type { ReactNode } from "react";
import { requireUser } from "@/lib/require-role";

export const metadata: Metadata = {
  title: "Pizza Details",
  description:
    "View pizza details, restaurant information, and ordering options on PizzaHub.",
  robots: { index: false, follow: false },
};

export default async function MenuDetailsLayout({
  children,
}: {
  children: ReactNode;
}) {
  await requireUser();
  return <>{children}</>;
}
