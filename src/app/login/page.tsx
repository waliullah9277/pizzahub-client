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
  const [googleLoading, setGoogleLoading] = useState(false);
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

  // Google Login
  const handleGoogleLogin = async () => {
    setError("");
    setGoogleLoading(true);

    try {
      const { error: googleError } = await authClient.signIn.social({
        provider: "google",
        callbackURL: "/",
        errorCallbackURL: "/login",
      });

      if (googleError) {
        throw new Error(googleError.message || "Google sign-in failed.");
      }
      // সফল হলে browser নিজেই Google এ চলে যাবে
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Google sign-in failed.";

      setError(message);
      toast.error(message);
      setGoogleLoading(false);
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
            disabled={loading || googleLoading}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#D70F64] py-3 font-semibold text-white transition hover:bg-[#B90B54] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading && <Loader2 size={18} className="animate-spin" />}
            {loading ? "Signing In..." : "Sign In"}
          </button>
        </form>

        {/* Divider */}
        <div className="my-6 flex items-center gap-3 text-xs text-[#786B72]">
          <span className="h-px flex-1 bg-[#F0DDE4]" />
          OR
          <span className="h-px flex-1 bg-[#F0DDE4]" />
        </div>

        {/* Google Button */}
        <button
          type="button"
          onClick={handleGoogleLogin}
          disabled={loading || googleLoading}
          className="flex w-full items-center justify-center gap-3 rounded-lg border border-[#F0DDE4] bg-white py-3 font-semibold text-[#292126] transition hover:bg-[#FFF7F5] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {googleLoading ? (
            <Loader2 size={18} className="animate-spin" />
          ) : (
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.27-4.74 3.27-8.1z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.1a6.6 6.6 0 0 1 0-4.2V7.06H2.18a11 11 0 0 0 0 9.88l3.66-2.84z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1A11 11 0 0 0 2.18 7.06l3.66 2.84C6.71 7.31 9.14 5.38 12 5.38z"
              />
            </svg>
          )}
          {googleLoading ? "Redirecting..." : "Sign in with Google"}
        </button>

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
