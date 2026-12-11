"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { User, Store, Eye, EyeOff, Upload } from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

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
      let imageUrl = "";

      // Upload profile image
      if (image) {
        const formData = new FormData();
        formData.append("image", image);

        const uploadResponse = await fetch(`${API_URL}/menu/upload-image`, {
          method: "POST",
          body: formData,
        });

        const uploadResult = await uploadResponse.json();

        if (!uploadResponse.ok || !uploadResult.success) {
          throw new Error("Profile image upload failed.");
        }

        imageUrl = uploadResult.imageUrl;
      }

      // Create account
      const { error: signupError } = await authClient.signUp.email({
        name: name.trim(),
        email: email.trim(),
        password,
        image: imageUrl || undefined,
        role,
        ...(role === "vendor" ? { businessName: businessName.trim() } : {}),
      });

      if (signupError) {
        throw new Error(signupError.message);
      }

      router.push("/");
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
            disabled={loading}
            className="w-full rounded-lg bg-[#D70F64] py-3 font-semibold text-white transition hover:bg-[#B90B54] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Creating Account..." : "Create Account"}
          </button>
        </form>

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
