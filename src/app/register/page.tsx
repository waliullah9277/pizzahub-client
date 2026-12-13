"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { User, Store, Eye, EyeOff, Upload, Loader2 } from "lucide-react";
import { uploadProfileImage } from "@/services/profile.service";

const RegisterPage = () => {
  const router = useRouter();

  const [role, setRole] = useState("customer");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [error, setError] = useState("");

  const handleImageChange = (file: File | undefined) => {
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Image size must be less than 5MB.");
      return;
    }

    setImage(file);
    setPreview(URL.createObjectURL(file));
    setError("");
  };

  const handleRegister = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    if (!name.trim()) {
      setError("Please enter your full name.");
      return;
    }

    if (password.length < 6) {
      setError("Password must contain at least 6 characters.");
      return;
    }

    if (!/[A-Z]/.test(password) || !/[a-z]/.test(password)) {
      setError(
        "Password must contain at least one uppercase and one lowercase letter.",
      );
      return;
    }

    if (role === "vendor" && !businessName.trim()) {
      setError("Please enter your restaurant or business name.");
      return;
    }

    setLoading(true);

    try {
      // Create account (image upload needs a logged-in user, so it comes after)
      const { error: signupError } = await authClient.signUp.email({
        name: name.trim(),
        email: email.trim(),
        password,
        role,
        businessName: role === "vendor" ? businessName.trim() : "",
      });

      if (signupError) {
        throw new Error(signupError.message);
      }

      // Optional profile image
      if (image) {
        try {
          const imageUrl = await uploadProfileImage(image);
          await authClient.updateUser({ image: imageUrl });
        } catch {
          toast.warning(
            "Account created, but the image upload failed. You can add it from Profile Settings.",
          );
        }
      }

      toast.success("Account created successfully!");

      router.push(
        role === "vendor" ? "/vendor/dashboard" : "/customer/dashboard",
      );
      router.refresh();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  // Google Sign Up (সবসময় Customer account হয়)
  const handleGoogleRegister = async () => {
    setError("");
    setGoogleLoading(true);

    try {
      const { error: googleError } = await authClient.signIn.social({
        provider: "google",
        callbackURL: "/",
        errorCallbackURL: "/register",
      });

      if (googleError) {
        throw new Error(googleError.message || "Google sign-up failed.");
      }
      // সফল হলে browser নিজেই Google এ চলে যাবে
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Google sign-up failed.";

      setError(message);
      toast.error(message);
      setGoogleLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#FFF7F5] px-4 py-12">
      <div className="mx-auto max-w-xl rounded-2xl border border-[#F0DDE4] bg-white p-6 shadow-sm sm:p-10">
        <div className="mb-8 text-center">
          <h1 className="font-heading text-3xl font-bold text-[#292126]">
            Create Your Account
          </h1>
          <p className="mt-2 text-sm text-[#786B72]">
            Join PizzaHub and enjoy your favorite pizzas.
          </p>
        </div>

        <form onSubmit={handleRegister} className="space-y-5">
          {/* Account Type */}
          <div>
            <label className="mb-2 block text-sm font-semibold">
              I want to join as
            </label>

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setRole("customer")}
                className={`flex items-center justify-center gap-2 rounded-xl border p-4 transition ${
                  role === "customer"
                    ? "border-[#D70F64] bg-[#FCE8EF] text-[#D70F64]"
                    : "border-[#F0DDE4] text-[#786B72]"
                }`}
              >
                <User size={20} />
                Customer
              </button>

              <button
                type="button"
                onClick={() => setRole("vendor")}
                className={`flex items-center justify-center gap-2 rounded-xl border p-4 transition ${
                  role === "vendor"
                    ? "border-[#D70F64] bg-[#FCE8EF] text-[#D70F64]"
                    : "border-[#F0DDE4] text-[#786B72]"
                }`}
              >
                <Store size={20} />
                Vendor
              </button>
            </div>
          </div>

          {/* Full Name */}
          <div>
            <label className="mb-2 block text-sm font-semibold">
              Full Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your full name"
              required
              className="w-full rounded-lg border border-[#F0DDE4] px-4 py-3 outline-none focus:border-[#D70F64]"
            />
          </div>

          {/* Email */}
          <div>
            <label className="mb-2 block text-sm font-semibold">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
              className="w-full rounded-lg border border-[#F0DDE4] px-4 py-3 outline-none focus:border-[#D70F64]"
            />
          </div>

          {/* Business Name */}
          {role === "vendor" && (
            <div>
              <label className="mb-2 block text-sm font-semibold">
                Restaurant / Business Name
              </label>
              <input
                type="text"
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
                placeholder="Enter your restaurant name"
                required
                className="w-full rounded-lg border border-[#F0DDE4] px-4 py-3 outline-none focus:border-[#D70F64]"
              />
            </div>
          )}

          {/* Password */}
          <div>
            <label className="mb-2 block text-sm font-semibold">Password</label>

            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Create a strong password"
                required
                className="w-full rounded-lg border border-[#F0DDE4] px-4 py-3 pr-12 outline-none focus:border-[#D70F64]"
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

            <p className="mt-2 text-xs text-[#786B72]">
              Minimum 6 characters, including uppercase and lowercase letters.
            </p>
          </div>

          {/* Profile Image */}
          <div>
            <label className="mb-2 block text-sm font-semibold">
              Profile Image (Optional)
            </label>

            <label className="flex cursor-pointer items-center gap-3 rounded-lg border border-dashed border-[#D70F64] p-4">
              {preview ? (
                <img
                  src={preview}
                  alt="Profile preview"
                  className="h-14 w-14 rounded-full object-cover"
                />
              ) : (
                <Upload size={24} className="text-[#D70F64]" />
              )}

              <span className="text-sm text-[#786B72]">
                {image ? image.name : "Choose a profile image"}
              </span>

              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => handleImageChange(e.target.files?.[0])}
              />
            </label>
          </div>

          {/* Error */}
          {error && (
            <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
              {error}
            </p>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={loading || googleLoading}
            className="w-full rounded-lg bg-[#D70F64] py-3 font-semibold text-white transition hover:bg-[#B90B54] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Creating Account..." : "Create Account"}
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
          onClick={handleGoogleRegister}
          disabled={loading || googleLoading || role === "vendor"}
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
          {googleLoading ? "Redirecting..." : "Sign up with Google"}
        </button>

        <p className="mt-2 text-center text-xs text-[#786B72]">
          {role === "vendor"
            ? "Restaurant owners must register with email, because a business name is required."
            : "Google sign-up creates a Customer account."}
        </p>

        <p className="mt-6 text-center text-sm text-[#786B72]">
          Already have an account?{" "}
          <a
            href="/login"
            className="font-semibold text-[#D70F64] hover:underline"
          >
            Sign In
          </a>
        </p>
      </div>
    </main>
  );
};

export default RegisterPage;
