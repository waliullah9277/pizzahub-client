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

export const metadata: Metadata = {
  title: "PizzaHub | Pizza Ordering & Delivery",
  description:
    "Discover delicious pizzas from local restaurants and get them delivered fresh to your door with PizzaHub.",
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
