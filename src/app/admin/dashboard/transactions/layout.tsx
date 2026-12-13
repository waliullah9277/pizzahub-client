import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Transactions",
  description: "View PizzaHub vendor subscription payment transactions.",
  robots: { index: false, follow: false },
};

export default function AdminTransactionsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
