import dns from "node:dns";
dns.setServers(["8.8.8.8", "8.8.4.4"]);
import type { Metadata } from "next";
import { DM_Serif_Display, Manrope } from "next/font/google";
import Navbar from "@/components/shared/navbar";
import "./globals.css";
import Footer from "@/components/shared/footer";
import { Toaster } from "sonner";
import { FavoritesProvider } from "@/components/shared/favorites-provider";

const dmSerif = DM_Serif_Display({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: "400",
});

const manrope = Manrope({
  variable: "--font-body",
  subsets: ["latin"],
});

const appUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(appUrl),
  title: {
    default: "PizzaHub | Fresh Pizza from Local Restaurants",
    template: "%s | PizzaHub",
  },
  description:
    "Discover delicious pizzas from local restaurants, explore menus, and enjoy fresh pizza with PizzaHub.",
  applicationName: "PizzaHub",
  alternates: { canonical: "/" },
  keywords: [
    "PizzaHub",
    "pizza ordering",
    "online pizza menu",
    "local pizza restaurants",
    "pizza delivery",
  ],
  openGraph: {
    type: "website",
    siteName: "PizzaHub",
    title: "PizzaHub | Fresh Pizza from Local Restaurants",
    description:
      "Discover delicious pizzas from local restaurants, explore menus, and enjoy fresh pizza with PizzaHub.",
    url: "/",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "PizzaHub | Fresh Pizza from Local Restaurants",
    description:
      "Discover delicious pizzas from local restaurants, explore menus, and enjoy fresh pizza with PizzaHub.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${dmSerif.variable} ${manrope.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <FavoritesProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </FavoritesProvider>
        <Toaster position="top-right" richColors closeButton duration={3000} />
      </body>
    </html>
  );
}
