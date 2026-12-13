import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "My Menu Items",
  description: "Manage your restaurant's PizzaHub menu items and availability.",
  robots: { index: false, follow: false },
};

export default function VendorMenuLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
