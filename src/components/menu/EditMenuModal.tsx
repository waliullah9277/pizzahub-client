"use client";

import { useState } from "react";
import { Loader2, ImagePlus, X } from "lucide-react";
import { toast } from "sonner";
import type { MenuItem } from "@/types/menu.types";
import { uploadMenuImage, updateMenuItem } from "@/services/menu.service";

const categories = [
  "Classic Pizzas",
  "Vegetarian Pizzas",
  "Meat Lovers",
  "Specialty/Gourmet",
  "Sides & Appetizers",
  "Beverages & Desserts",
];

interface EditMenuModalProps {
  item: MenuItem;
  onClose: () => void;
  onUpdated: () => void;
}

export default function EditMenuModal({
  item,
  onClose,
  onUpdated,
}: EditMenuModalProps) {
  const [formData, setFormData] = useState({
    itemName: item.itemName,
    category: item.category,
    description: item.description,
    price: String(item.price),
    location: item.location,
  });

  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState(item.images?.[0] || "");
  const [loading, setLoading] = useState(false);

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
      toast.error("Please select a valid image.");
      return;
    }

    if (selectedFile.size > 5 * 1024 * 1024) {
      toast.error("Image size must be less than 5MB.");
      return;
    }

    setImage(selectedFile);
    setPreview(URL.createObjectURL(selectedFile));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setLoading(true);

    try {
      let imageUrls = item.images;

      // Upload new image only if vendor selected one
      if (image) {
        const imageUrl = await uploadMenuImage(image);
        imageUrls = [imageUrl];
      }

      await updateMenuItem(item._id, {
        ...formData,
        price: Number(formData.price),
        images: imageUrls,
      });

      toast.success(
        "Menu item updated successfully! Waiting for admin approval.",
      );

      onUpdated();
      onClose();
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Failed to update menu item.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-card shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-border bg-card p-5">
          <div>
            <h2 className="text-xl font-bold text-foreground">
              Edit Menu Item
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Update your pizza information.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={loading}
            className="rounded-lg p-2 text-muted-foreground transition hover:bg-muted hover:text-foreground"
          >
            <X size={20} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5 p-5">
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">
              Pizza Name
            </label>

            <input
              name="itemName"
              value={formData.itemName}
              onChange={handleChange}
              required
              className="w-full rounded-lg border border-border bg-background px-4 py-3 outline-none focus:border-primary"
            />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">
                Category
              </label>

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
              <label className="text-sm font-medium text-foreground">
                Price (BDT)
              </label>

              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                min="1"
                required
                className="w-full rounded-lg border border-border bg-background px-4 py-3 outline-none focus:border-primary"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">
              Restaurant Location
            </label>

            <input
              name="location"
              value={formData.location}
              onChange={handleChange}
              required
              className="w-full rounded-lg border border-border bg-background px-4 py-3 outline-none focus:border-primary"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">
              Description
            </label>

            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows={4}
              required
              className="w-full resize-none rounded-lg border border-border bg-background px-4 py-3 outline-none focus:border-primary"
            />
          </div>

          {/* Image */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">
              Pizza Image
            </label>

            <label className="flex min-h-44 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-border bg-background p-4 text-center transition hover:border-primary">
              {preview ? (
                <div className="w-full">
                  <img
                    src={preview}
                    alt="Pizza preview"
                    className="mx-auto max-h-56 rounded-lg object-cover"
                  />

                  <span className="mt-3 block text-sm text-muted-foreground">
                    Click to change image
                  </span>
                </div>
              ) : (
                <>
                  <ImagePlus className="mb-3 h-10 w-10 text-primary" />
                  <span className="font-medium text-foreground">
                    Upload Pizza Image
                  </span>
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
                  setPreview(item.images?.[0] || "");
                }}
                className="inline-flex items-center gap-1 text-sm text-red-500"
              >
                <X size={15} />
                Restore original image
              </button>
            )}
          </div>

          <div className="flex flex-col-reverse gap-3 border-t border-border pt-5 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              className="rounded-lg border border-border px-5 py-3 text-sm font-semibold text-foreground hover:bg-muted disabled:opacity-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading}
              className="flex items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-white hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  Updating...
                </>
              ) : (
                "Save Changes"
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
