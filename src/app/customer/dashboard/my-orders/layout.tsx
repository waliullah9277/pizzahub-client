import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "My Orders",
  description: "Track your PizzaHub orders and check their latest status.",
  robots: { index: false, follow: false },
};

export default function MyOrdersLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
