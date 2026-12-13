import "server-only";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";

export type AppRole = "admin" | "vendor" | "customer";

type SessionUser = {
  role?: string;
  isBlocked?: boolean;
};

const dashboardPath: Record<AppRole, string> = {
  admin: "/admin/dashboard",
  vendor: "/vendor/dashboard",
  customer: "/customer/dashboard",
};

// Login kora user dorkar (je kono role)
export async function requireUser() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/login");
  }

  const user = session.user as typeof session.user & SessionUser;

  // Blocked user protected page e dhukte parbe na
  if (user.isBlocked) {
    redirect("/login");
  }

  return { session, user };
}

// Nirdishto role dorkar
export async function requireRole(role: AppRole) {
  const result = await requireUser();
  const userRole = result.user.role as AppRole | undefined;

  if (userRole !== role) {
    // Onno role e dhukte chaile nijer dashboard e pathay
    redirect(userRole ? dashboardPath[userRole] : "/login");
  }

  return result;
}
