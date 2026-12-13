import { authClient } from "@/lib/auth-client";

export const API_URL = process.env.NEXT_PUBLIC_API_URL;

// Backend er jonno JWT token niye Authorization header banay
export const getAuthHeaders = async (): Promise<Record<string, string>> => {
  const { data } = await authClient.token();

  if (!data?.token) {
    return {};
  }

  return { Authorization: `Bearer ${data.token}` };
};
