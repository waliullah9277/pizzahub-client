"use client";

import { useEffect, useRef, useState } from "react";
import { Camera, Loader2, Trash2, UserRound } from "lucide-react";
import { toast } from "sonner";

import DashboardLayout from "@/components/dashboard/dashboard-layout";
import { authClient } from "@/lib/auth-client";
import { uploadProfileImage } from "@/services/profile.service";

import PremiumBadge from "@/components/shared/premium-badge";

type Role = "customer" | "vendor" | "admin";

const MAX_IMAGE_SIZE = 5 * 1024 * 1024;

const ProfilePage = () => {
  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;

  const fileInputRef = useRef<HTMLInputElement>(null);
  const initialized = useRef(false);

  const [name, setName] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [imageUrl, setImageUrl] = useState<string | null>(null);

  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  // Fill the form once, when the session is loaded
  useEffect(() => {
    if (user && !initialized.current) {
      setName(user.name || "");
      setBusinessName(user.businessName || "");
      setImageUrl(user.image || null);
      initialized.current = true;
    }
  }, [user]);

  if (isPending || !user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#FFF7F5]">
        <Loader2 className="h-10 w-10 animate-spin text-[#D70F64]" />
      </div>
    );
  }

  const role = (user.role as Role) || "customer";
  const isVendor = role === "vendor";

  const isPremium = isVendor && user.subscriptionPlan === "premium";

  const hasChanges =
    name.trim() !== (user.name || "") ||
    (imageUrl || null) !== (user.image || null) ||
    (isVendor && businessName.trim() !== (user.businessName || ""));

  const handleImageChange = async (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = event.target.files?.[0];

    // Allow selecting the same file again
    event.target.value = "";

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please select an image file.");
      return;
    }

    if (file.size > MAX_IMAGE_SIZE) {
      toast.error("Image must be smaller than 5MB.");
      return;
    }

    try {
      setUploading(true);

      const uploadedUrl = await uploadProfileImage(file);
      setImageUrl(uploadedUrl);

      toast.success("Image uploaded. Click Save Changes to apply it.");
    } catch (uploadError) {
      toast.error(
        uploadError instanceof Error
          ? uploadError.message
          : "Image upload failed.",
      );
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    const trimmedName = name.trim();
    const trimmedBusinessName = businessName.trim();

    if (trimmedName.length < 2) {
      const message = "Name must be at least 2 characters.";
      setError(message);
      toast.error(message);
      return;
    }

    if (isVendor && !trimmedBusinessName) {
      const message = "Business name is required.";
      setError(message);
      toast.error(message);
      return;
    }

    try {
      setSaving(true);

      const { error: updateError } = await authClient.updateUser({
        name: trimmedName,
        image: imageUrl,
        ...(isVendor ? { businessName: trimmedBusinessName } : {}),
      });

      if (updateError) {
        throw new Error(updateError.message || "Failed to update profile.");
      }

      toast.success("Profile updated successfully.");
    } catch (updateError) {
      const message =
        updateError instanceof Error
          ? updateError.message
          : "Failed to update profile.";

      setError(message);
      toast.error(message);
    } finally {
      setSaving(false);
    }
  };

  const inputClass =
    "w-full rounded-lg border border-[#F0DDE4] px-4 py-3 outline-none transition focus:border-[#D70F64]";

  const readOnlyClass =
    "w-full cursor-not-allowed rounded-lg border border-[#F0DDE4] bg-[#FFF7F5] px-4 py-3 capitalize text-[#786B72]";

  return (
    <DashboardLayout
      role={role}
      title="Profile Settings"
      description="Update your personal information and profile image."
    >
      <form
        onSubmit={handleSubmit}
        className="mx-auto max-w-2xl space-y-6 rounded-2xl border border-[#F0DDE4] bg-white p-6 sm:p-8"
      >
        {/* Profile Image */}
        <div className="flex flex-col items-center gap-4 sm:flex-row">
          <div className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#FCE8EF]">
            {imageUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={imageUrl}
                alt={name || "Profile"}
                className="h-full w-full object-cover"
              />
            ) : (
              <UserRound size={40} className="text-[#D70F64]" />
            )}
          </div>

          <div className="text-center sm:text-left">
            {isPremium && <PremiumBadge className="mb-2" />}
            <p className="font-semibold text-[#292126]">Profile Image</p>
            <p className="mt-1 text-sm text-[#786B72]">
              JPG or PNG, up to 5MB. This is optional.
            </p>

            <div className="mt-3 flex flex-wrap justify-center gap-2 sm:justify-start">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="hidden"
              />

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={uploading || saving}
                className="inline-flex items-center gap-2 rounded-lg border border-[#F0DDE4] px-4 py-2 text-sm font-semibold text-[#292126] transition hover:bg-[#FFF7F5] disabled:opacity-60"
              >
                {uploading ? (
                  <Loader2 size={16} className="animate-spin" />
                ) : (
                  <Camera size={16} />
                )}
                {uploading ? "Uploading..." : "Change Image"}
              </button>

              {imageUrl && (
                <button
                  type="button"
                  onClick={() => setImageUrl(null)}
                  disabled={uploading || saving}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#F0DDE4] px-4 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-50 disabled:opacity-60"
                >
                  <Trash2 size={16} />
                  Remove
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Name */}
        <div>
          <label
            htmlFor="name"
            className="mb-2 block text-sm font-semibold text-[#292126]"
          >
            Full Name
          </label>

          <input
            id="name"
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            className={inputClass}
            required
          />
        </div>

        {/* Business Name (vendors only) */}
        {isVendor && (
          <div>
            <label
              htmlFor="businessName"
              className="mb-2 block text-sm font-semibold text-[#292126]"
            >
              Business Name
            </label>

            <input
              id="businessName"
              type="text"
              value={businessName}
              onChange={(event) => setBusinessName(event.target.value)}
              className={inputClass}
              required
            />
          </div>
        )}

        {/* Email (read only) */}
        <div>
          <label className="mb-2 block text-sm font-semibold text-[#292126]">
            Email Address
          </label>

          <input
            type="email"
            value={user.email}
            readOnly
            className={`${readOnlyClass} normal-case`}
          />
        </div>

        {/* Role (read only) */}
        <div>
          <label className="mb-2 block text-sm font-semibold text-[#292126]">
            Account Role
          </label>

          <input type="text" value={role} readOnly className={readOnlyClass} />
        </div>

        {error && (
          <p
            role="alert"
            className="rounded-lg bg-red-50 p-3 text-sm text-red-600"
          >
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={saving || uploading || !hasChanges}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#D70F64] py-3 font-semibold text-white transition hover:bg-[#B90B54] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {saving && <Loader2 size={18} className="animate-spin" />}
          {saving ? "Saving..." : "Save Changes"}
        </button>
      </form>
    </DashboardLayout>
  );
};

export default ProfilePage;
