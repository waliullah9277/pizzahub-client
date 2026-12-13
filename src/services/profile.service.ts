import { API_URL, getAuthHeaders } from "@/lib/api";

// Upload profile image to ImgBB (any logged-in user)
export const uploadProfileImage = async (image: File): Promise<string> => {
  const formData = new FormData();
  formData.append("image", image);

  // FormData e Content-Type dio na, browser nijei dey
  const response = await fetch(`${API_URL}/profile/upload-image`, {
    method: "POST",
    headers: await getAuthHeaders(),
    body: formData,
  });

  const data = await response.json();

  if (!response.ok || !data.success) {
    throw new Error(data.message || "Image upload failed.");
  }

  return data.imageUrl;
};
