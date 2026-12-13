"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import {
  ArrowRight,
  Menu,
  Pizza,
  X,
  User,
  LayoutDashboard,
  Settings,
  LogOut,
  ChevronDown,
  Crown,
} from "lucide-react";

import { authClient } from "@/lib/auth-client";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Browse Menu", href: "/menu" },
];

const Navbar = () => {
  const pathname = usePathname();
  const router = useRouter();

  const { data: session, isPending } = authClient.useSession();

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [logoutLoading, setLogoutLoading] = useState(false);

  const user = session?.user;

  const isPremium =
    user?.role === "vendor" && user?.subscriptionPlan === "premium";

  const dashboardHref =
    user?.role === "admin"
      ? "/admin/dashboard"
      : user?.role === "vendor"
        ? "/vendor/dashboard"
        : "/customer/dashboard";

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  const closeMenus = () => {
    setIsMenuOpen(false);
    setIsProfileOpen(false);
  };

  const handleLogout = async () => {
    setLogoutLoading(true);

    try {
      const { error } = await authClient.signOut();

      if (error) {
        throw new Error(error.message);
      }

      toast.success("Logged out successfully.");

      closeMenus();
      router.replace("/login");
      router.refresh();
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Logout failed. Please try again.",
      );
    } finally {
      setLogoutLoading(false);
    }
  };

  const profileMenu = (
    <>
      <Link
        href={dashboardHref}
        onClick={closeMenus}
        className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-semibold text-foreground transition hover:bg-secondary"
      >
        <LayoutDashboard size={18} className="text-primary" />
        Dashboard
      </Link>

      <Link
        href="/profile"
        onClick={closeMenus}
        className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-semibold text-foreground transition hover:bg-secondary"
      >
        <Settings size={18} className="text-primary" />
        Profile Settings
      </Link>

      <div className="my-2 border-t border-border" />

      <button
        type="button"
        onClick={handleLogout}
        disabled={logoutLoading}
        className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left text-sm font-semibold text-red-600 transition hover:bg-red-50 disabled:opacity-60"
      >
        <LogOut size={18} />
        {logoutLoading ? "Signing Out..." : "Logout"}
      </button>
    </>
  );

  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-background/95 shadow-sm backdrop-blur-lg">
      <nav className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link
          href="/"
          onClick={closeMenus}
          className="group flex items-center gap-2.5"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-md transition-transform duration-300 group-hover:rotate-[-8deg]">
            <Pizza size={25} strokeWidth={2.2} />
          </div>

          <span className="text-2xl font-extrabold tracking-tight text-foreground">
            Pizza<span className="text-primary">Hub</span>
            <span className="ml-1 text-accent">.</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-9 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`relative py-2 text-sm font-bold transition-colors duration-200 ${
                isActive(link.href)
                  ? "text-primary"
                  : "text-muted-foreground hover:text-primary"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Desktop Authentication */}
        <div className="hidden items-center gap-3 md:flex">
          {isPending ? (
            <div className="h-10 w-28 animate-pulse rounded-xl bg-secondary" />
          ) : user ? (
            <div className="relative">
              <button
                type="button"
                onClick={() => setIsProfileOpen((previous) => !previous)}
                className="flex items-center gap-3 rounded-xl border border-border p-2 transition hover:bg-secondary"
                aria-expanded={isProfileOpen}
              >
                {user.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={user.image}
                    alt={user.name}
                    className="h-9 w-9 rounded-full object-cover"
                  />
                ) : (
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-secondary text-primary">
                    <User size={20} />
                  </div>
                )}

                <div className="max-w-32 text-left">
                  <p className="flex items-center gap-1 text-sm font-bold text-foreground">
                    <span className="truncate">{user.name}</span>
                    {isPremium && (
                      <Crown size={14} className="shrink-0 text-amber-500" />
                    )}
                  </p>
                  <p className="text-xs capitalize text-muted-foreground">
                    {user.role}
                  </p>
                </div>

                <ChevronDown
                  size={17}
                  className={`text-muted-foreground transition-transform ${
                    isProfileOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {isProfileOpen && (
                <div className="absolute right-0 top-full mt-3 w-60 rounded-xl border border-border bg-background p-2 shadow-xl">
                  {profileMenu}
                </div>
              )}
            </div>
          ) : (
            <>
              <Link
                href="/login"
                className="rounded-xl px-4 py-2.5 text-sm font-bold text-foreground transition-colors hover:text-primary"
              >
                Sign In
              </Link>

              <Link
                href="/register"
                className="group inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-bold text-primary-foreground shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow-md"
              >
                Sign Up
                <ArrowRight
                  size={16}
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setIsMenuOpen((previous) => !previous)}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-border text-foreground transition-colors hover:bg-secondary md:hidden"
          aria-label={
            isMenuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="border-t border-border bg-background px-4 py-5 shadow-lg md:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={closeMenus}
                className={`rounded-xl px-4 py-3 text-sm font-bold transition-colors ${
                  isActive(link.href)
                    ? "bg-secondary text-primary"
                    : "text-foreground hover:bg-secondary"
                }`}
              >
                {link.name}
              </Link>
            ))}

            <div className="mt-3 border-t border-border pt-4">
              {isPending ? (
                <div className="h-10 animate-pulse rounded-xl bg-secondary" />
              ) : user ? (
                <div className="space-y-3">
                  {/* Mobile User Information */}
                  <div className="flex items-center gap-3 px-3 py-2">
                    {user.image ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={user.image}
                        alt={user.name}
                        className="h-11 w-11 rounded-full object-cover"
                      />
                    ) : (
                      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-secondary text-primary">
                        <User size={22} />
                      </div>
                    )}

                    <div className="min-w-0">
                      <p className="flex items-center gap-1 text-sm font-bold text-foreground">
                        <span className="truncate">{user.name}</span>
                        {isPremium && (
                          <Crown
                            size={14}
                            className="shrink-0 text-amber-500"
                          />
                        )}
                      </p>
                      <p className="text-xs capitalize text-muted-foreground">
                        {user.role}
                      </p>
                    </div>
                  </div>

                  {/* Mobile Profile Menu */}
                  {profileMenu}
                </div>
              ) : (
                <div className="flex flex-col gap-3">
                  <Link
                    href="/login"
                    onClick={closeMenus}
                    className="rounded-xl border border-border py-3 text-center text-sm font-bold text-foreground transition-colors hover:bg-secondary"
                  >
                    Sign In
                  </Link>

                  <Link
                    href="/register"
                    onClick={closeMenus}
                    className="flex items-center justify-center gap-2 rounded-xl bg-primary py-3 text-sm font-bold text-primary-foreground transition-colors hover:bg-primary/90"
                  >
                    Get Started
                    <ArrowRight size={16} />
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
