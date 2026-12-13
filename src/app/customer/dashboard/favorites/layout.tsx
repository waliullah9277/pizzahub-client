import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "My Favorites",
  description:
    "Find the pizzas and menu items you saved to your PizzaHub favorites.",
  robots: { index: false, follow: false },
};

export default function FavoritesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
