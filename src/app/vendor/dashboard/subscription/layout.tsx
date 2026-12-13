import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Vendor Subscription",
  description: "Manage your PizzaHub vendor subscription and Premium plan.",
  robots: { index: false, follow: false },
};

export default function VendorSubscriptionLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
