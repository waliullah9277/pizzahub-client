import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Customer Orders",
  description:
    "Review and manage customer orders for your restaurant on PizzaHub.",
  robots: { index: false, follow: false },
};

export default function VendorOrdersLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
