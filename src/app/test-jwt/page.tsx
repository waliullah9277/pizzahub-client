"use client";

import { useState } from "react";
import { authClient } from "@/lib/auth-client";

export default function TestJWTPage() {
  const [message, setMessage] = useState("");

  const handleGetToken = async () => {
    setMessage("Getting JWT...");

    const { data, error } = await authClient.token();

    if (error) {
      setMessage(`Error: ${error.message}`);
      return;
    }

    if (data?.token) {
      console.log("TOKEN:", data.token);

      const base64 = data.token
        .split(".")[1]
        .replace(/-/g, "+")
        .replace(/_/g, "/");
      console.log("PAYLOAD:", JSON.parse(atob(base64)));

      setMessage(
        `JWT received successfully! Token length: ${data.token.length}`,
      );
      return;
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center">
      <div className="space-y-5 rounded-xl border p-8 text-center">
        <h1 className="text-2xl font-bold">JWT Token Test</h1>

        <button
          onClick={handleGetToken}
          className="rounded-lg bg-orange-600 px-6 py-3 text-white"
        >
          Get JWT Token
        </button>

        <p>{message}</p>
      </div>
    </main>
  );
}
