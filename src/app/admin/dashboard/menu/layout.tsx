import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Manage Menu Items",
  description:
    "Review, approve, reject, and manage PizzaHub restaurant menu items.",
  robots: { index: false, follow: false },
};

export default function AdminMenuLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
