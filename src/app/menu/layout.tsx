import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Browse Pizza Menu",
  description:
    "Browse PizzaHub's pizza menu, discover local restaurant dishes, and filter pizzas by category and location.",
  keywords: ["browse pizza menu", "pizza menu", "local pizza", "pizza dishes"],
  alternates: { canonical: "/menu" },
  openGraph: {
    title: "Browse Pizza Menu",
    description:
      "Explore pizzas and dishes from local restaurants on PizzaHub.",
    url: "/menu",
  },
};

export default function MenuLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
