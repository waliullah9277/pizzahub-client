import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Add Menu Item",
  description:
    "Add a new pizza or restaurant menu item to your PizzaHub restaurant menu.",
  robots: { index: false, follow: false },
};

export default function AddMenuLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
