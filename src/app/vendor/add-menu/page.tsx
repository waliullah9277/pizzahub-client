"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ImagePlus, Loader2, X } from "lucide-react";
import DashboardLayout from "@/components/dashboard/dashboard-layout";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

const categories = [
  "Classic Pizzas",
  "Vegetarian Pizzas",
  "Meat Lovers",
  "Specialty/Gourmet",
  "Sides & Appetizers",
  "Beverages & Desserts",
];

export default function AddMenuPage() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    itemName: "",
    category: "",
    description: "",
    price: "",
    location: "",
  });

  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];

    if (!selectedFile) return;

    if (!selectedFile.type.startsWith("image/")) {
      setError("Please select a valid image.");
      return;
    }

    if (selectedFile.size > 5 * 1024 * 1024) {
      setError("Image size must be less than 5MB.");
      return;
    }

    setImage(selectedFile);
    setPreview(URL.createObjectURL(selectedFile));
    setError("");
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setLoading(true);
    setError("");
    setMessage("");

    try {
      if (!image) {
        throw new Error("Please select a pizza image.");
      }

      // Upload image to ImgBB
      const imageFormData = new FormData();
      imageFormData.append("image", image);

      const uploadResponse = await fetch(`${API_URL}/menu/upload-image`, {
        method: "POST",
        credentials: "include",
        body: imageFormData,
      });

      const uploadResult = await uploadResponse.json();

      if (!uploadResponse.ok || !uploadResult.success) {
        throw new Error(uploadResult.message || "Image upload failed.");
      }

      // Save pizza information
      const menuResponse = await fetch(`${API_URL}/menu`, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          price: Number(formData.price),
          images: [uploadResult.imageUrl],
        }),
      });

      const menuResult = await menuResponse.json();

      if (!menuResponse.ok || !menuResult.success) {
        throw new Error(menuResult.message || "Failed to add pizza.");
      }

      setMessage(menuResult.message);

      setFormData({
        itemName: "",
        category: "",
        description: "",
        price: "",
        location: "",
      });

      setImage(null);
      setPreview("");

      setTimeout(() => {
        router.push("/vendor/dashboard");
      }, 1500);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout
      role="vendor"
      title="Add Menu Item"
      description="Add a new pizza to your restaurant menu."
    >
      <div className="mx-auto max-w-3xl">
        <form
          onSubmit={handleSubmit}
          className="space-y-6 rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-8"
        >
          <div>
            <h2 className="text-xl font-semibold text-foreground">
              Pizza Information
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Provide the details of your new menu item.
            </p>
          </div>

          {error && (
            <div className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
              {error}
            </div>
          )}

          {message && (
            <div className="rounded-lg bg-green-50 p-3 text-sm text-green-700">
              {message}
            </div>
          )}

          <div className="space-y-2">
            <label className="text-sm font-medium">Pizza Name</label>
            <input
              name="itemName"
              value={formData.itemName}
              onChange={handleChange}
              placeholder="e.g. Pepperoni Pizza"
              required
              className="w-full rounded-lg border border-border bg-background px-4 py-3 outline-none focus:border-primary"
            />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <label className="text-sm font-medium">Category</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-border bg-background px-4 py-3 outline-none focus:border-primary"
              >
                <option value="">Select category</option>
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Price (BDT)</label>
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                placeholder="450"
                min="1"
                required
                className="w-full rounded-lg border border-border bg-background px-4 py-3 outline-none focus:border-primary"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Restaurant Location</label>
            <input
              name="location"
              value={formData.location}
              onChange={handleChange}
              placeholder="e.g. Dhanmondi, Dhaka"
              required
              className="w-full rounded-lg border border-border bg-background px-4 py-3 outline-none focus:border-primary"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe your delicious pizza..."
              rows={4}
              required
              className="w-full resize-none rounded-lg border border-border bg-background px-4 py-3 outline-none focus:border-primary"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Pizza Image</label>

            <label className="flex min-h-48 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-border bg-background p-4 text-center transition hover:border-primary">
              {preview ? (
                <div className="relative w-full">
                  <img
                    src={preview}
                    alt="Pizza preview"
                    className="mx-auto max-h-64 rounded-lg object-cover"
                  />
                  <span className="mt-3 block text-sm text-muted-foreground">
                    Click to change image
                  </span>
                </div>
              ) : (
                <>
                  <ImagePlus className="mb-3 h-10 w-10 text-primary" />
                  <span className="font-medium">Upload Pizza Image</span>
                  <span className="mt-1 text-xs text-muted-foreground">
                    PNG, JPG or WEBP (Maximum 5MB)
                  </span>
                </>
              )}

              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="hidden"
              />
            </label>

            {image && (
              <button
                type="button"
                onClick={() => {
                  setImage(null);
                  setPreview("");
                }}
                className="inline-flex items-center gap-1 text-sm text-red-500"
              >
                <X size={15} /> Remove image
              </button>
            )}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-5 py-3 font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" />
                Uploading...
              </>
            ) : (
              "Add Pizza"
            )}
          </button>
        </form>
      </div>
    </DashboardLayout>
  );
}
