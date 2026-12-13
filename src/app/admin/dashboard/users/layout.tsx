import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Manage Users",
  description: "Review and manage PizzaHub customer and vendor accounts.",
  robots: { index: false, follow: false },
};

export default function AdminUsersLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
