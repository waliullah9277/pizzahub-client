"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { toast } from "sonner";
import { Eye, EyeOff, Loader2, LockKeyhole } from "lucide-react";
import { authClient } from "@/lib/auth-client";

const LoginPage = () => {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      // Sign in with email and password
      const { error: loginError } = await authClient.signIn.email({
        email: email.trim(),
        password,
      });

      if (loginError) {
        throw new Error(loginError.message || "Invalid email or password.");
      }

      // Get logged-in user session
      const { data: session, error: sessionError } =
        await authClient.getSession();

      if (sessionError || !session) {
        throw new Error("Unable to retrieve your account information.");
      }

      // Blocked users cannot log in
      const user = session.user as typeof session.user & {
        isBlocked?: boolean;
      };

      if (user.isBlocked) {
        await authClient.signOut();

        throw new Error(
          "Your account has been blocked. Please contact support.",
        );
      }

      toast.success(`Welcome back, ${user.name}!`);

      // Redirect based on user role
      const role = user.role;

      if (role === "admin") {
        router.replace("/admin/dashboard");
      } else if (role === "vendor") {
        router.replace("/vendor/dashboard");
      } else {
        router.replace("/customer/dashboard");
      }

      router.refresh();
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Login failed. Please try again.";

      setError(message);
      toast.error(message);
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#FFF7F5] px-4 py-12">
      <div className="w-full max-w-md rounded-2xl border border-[#F0DDE4] bg-white p-6 shadow-sm sm:p-9">
        {/* Header */}
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#FCE8EF]">
            <LockKeyhole size={26} className="text-[#D70F64]" />
          </div>

          <h1 className="font-heading text-3xl font-bold text-[#292126]">
            Welcome Back!
          </h1>

          <p className="mt-2 text-sm text-[#786B72]">
            Sign in to continue your PizzaHub journey.
          </p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleLogin} className="space-y-5">
          {/* Email */}
          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-sm font-semibold text-[#292126]"
            >
              Email Address
            </label>

            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
              className="w-full rounded-lg border border-[#F0DDE4] px-4 py-3 outline-none transition focus:border-[#D70F64]"
            />
          </div>

          {/* Password */}
          <div>
            <label
              htmlFor="password"
              className="mb-2 block text-sm font-semibold text-[#292126]"
            >
              Password
            </label>

            <div className="relative">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                required
                className="w-full rounded-lg border border-[#F0DDE4] px-4 py-3 pr-12 outline-none transition focus:border-[#D70F64]"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-[#786B72]"
                aria-label="Toggle password visibility"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          {/* Error */}
          {error && (
            <p
              role="alert"
              className="rounded-lg bg-red-50 p-3 text-sm text-red-600"
            >
              {error}
            </p>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#D70F64] py-3 font-semibold text-white transition hover:bg-[#B90B54] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading && <Loader2 size={18} className="animate-spin" />}
            {loading ? "Signing In..." : "Sign In"}
          </button>
        </form>

        {/* Register Link */}
        <p className="mt-6 text-center text-sm text-[#786B72]">
          Don&apos;t have an account?{" "}
          <Link
            href="/register"
            className="font-semibold text-[#D70F64] hover:underline"
          >
            Create Account
          </Link>
        </p>
      </div>
    </main>
  );
};

export default LoginPage;
