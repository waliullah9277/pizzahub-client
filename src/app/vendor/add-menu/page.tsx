"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ImagePlus, Pizza, X } from "lucide-react";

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
  const [formData, setFormData] = useState({
    itemName: "",
    category: "",
    description: "",
    price: "",
    location: "",
  });

  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState("");
  const [uploading, setUploading] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedImage = e.target.files?.[0];

    if (!selectedImage) return;

    if (!selectedImage.type.startsWith("image/")) {
      setError("Please select a valid image.");
      return;
    }

    if (selectedImage.size > 5 * 1024 * 1024) {
      setError("Image size must be less than 5 MB.");
      return;
    }

    setError("");
    setImage(selectedImage);
    setPreview(URL.createObjectURL(selectedImage));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!image) {
      setError("Please select a pizza image.");
      return;
    }

    setLoading(true);
    setError("");
    setMessage("");

    try {
      // Upload Image to ImgBB through Backend
      setUploading(true);

      const imageFormData = new FormData();
      imageFormData.append("image", image);

      const uploadResponse = await fetch(`${API_URL}/menu/upload-image`, {
        method: "POST",
        body: imageFormData,
      });

      const uploadResult = await uploadResponse.json();

      if (!uploadResponse.ok) {
        throw new Error(uploadResult.message || "Image upload failed.");
      }

      const imageUrl = uploadResult.imageUrl;

      setUploading(false);

      // Save Pizza Information to MongoDB
      const response = await fetch(`${API_URL}/menu`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          vendorId: "demo-vendor",
          ...formData,
          price: Number(formData.price),
          images: [imageUrl],
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to add pizza.");
      }

      setMessage("Pizza added successfully!");

      setFormData({
        itemName: "",
        category: "",
        description: "",
        price: "",
        location: "",
      });

      setImage(null);
      setPreview("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
      setUploading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#FFF7F5] px-4 py-12">
      <div className="mx-auto max-w-3xl">
        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-[#786B72] hover:text-[#D70F64]"
        >
          <ArrowLeft size={18} />
          Back to Home
        </Link>

        <div className="mb-8">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FCE8EF] text-[#D70F64]">
            <Pizza size={30} />
          </div>

          <h1 className="text-3xl font-bold text-[#292126]">Add New Pizza</h1>

          <p className="mt-2 text-[#786B72]">
            Add your delicious pizza to the PizzaHub menu.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-6 rounded-2xl border border-[#F0DDE4] bg-white p-6 shadow-sm sm:p-8"
        >
          <div>
            <label className="mb-2 block text-sm font-semibold text-[#292126]">
              Pizza Name
            </label>
            <input
              type="text"
              name="itemName"
              value={formData.itemName}
              onChange={handleChange}
              placeholder="e.g. Pepperoni Pizza"
              required
              className="w-full rounded-xl border border-[#F0DDE4] px-4 py-3 outline-none focus:border-[#D70F64]"
            />
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-semibold text-[#292126]">
                Category
              </label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                required
                className="w-full rounded-xl border border-[#F0DDE4] bg-white px-4 py-3 outline-none focus:border-[#D70F64]"
              >
                <option value="">Select category</option>
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-[#292126]">
                Price (BDT)
              </label>
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                placeholder="e.g. 650"
                min="1"
                required
                className="w-full rounded-xl border border-[#F0DDE4] px-4 py-3 outline-none focus:border-[#D70F64]"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-[#292126]">
              Description
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe your delicious pizza..."
              rows={4}
              required
              className="w-full resize-none rounded-xl border border-[#F0DDE4] px-4 py-3 outline-none focus:border-[#D70F64]"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-[#292126]">
              Restaurant Location
            </label>
            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleChange}
              placeholder="e.g. Dhanmondi, Dhaka"
              required
              className="w-full rounded-xl border border-[#F0DDE4] px-4 py-3 outline-none focus:border-[#D70F64]"
            />
          </div>

          {/* Image Upload */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-[#292126]">
              Pizza Image
            </label>

            {preview ? (
              <div className="relative overflow-hidden rounded-xl border border-[#F0DDE4]">
                <img
                  src={preview}
                  alt="Pizza preview"
                  className="h-64 w-full object-cover"
                />

                <button
                  type="button"
                  onClick={() => {
                    setImage(null);
                    setPreview("");
                  }}
                  className="absolute right-3 top-3 rounded-full bg-white p-2 text-red-500 shadow"
                >
                  <X size={18} />
                </button>
              </div>
            ) : (
              <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#F0DDE4] bg-[#FFF7F5] px-4 py-10 transition hover:border-[#D70F64]">
                <ImagePlus size={35} className="mb-3 text-[#D70F64]" />
                <span className="font-semibold text-[#292126]">
                  Click to upload image
                </span>
                <span className="mt-1 text-xs text-[#786B72]">
                  PNG, JPG or WEBP (Maximum 5 MB)
                </span>

                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="hidden"
                />
              </label>
            )}
          </div>

          {message && (
            <p className="rounded-xl bg-green-50 p-3 text-sm text-green-700">
              {message}
            </p>
          )}

          {error && (
            <p className="rounded-xl bg-red-50 p-3 text-sm text-red-600">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading || uploading}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#D70F64] px-6 py-3.5 font-semibold text-white transition hover:bg-[#B80B53] disabled:cursor-not-allowed disabled:opacity-60"
          >
            <Pizza size={20} />
            {uploading
              ? "Uploading Image..."
              : loading
                ? "Adding Pizza..."
                : "Add Pizza"}
          </button>
        </form>
      </div>
    </main>
  );
}
