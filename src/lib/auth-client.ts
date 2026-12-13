import { createAuthClient } from "better-auth/react";
import { jwtClient, inferAdditionalFields } from "better-auth/client/plugins";

export const authClient = createAuthClient({
  // Better Auth এখন Next.js API Route ব্যবহার করবে
  baseURL: process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",

  fetchOptions: {
    credentials: "include",
  },

  plugins: [
    jwtClient(),

    inferAdditionalFields({
      user: {
        role: {
          type: "string",
          required: false,
        },

        businessName: {
          type: "string",
          required: false,
        },

        isBlocked: {
          type: "boolean",
          required: false,
          input: false,
        },

        subscriptionPlan: {
          type: "string",
          required: false,
          input: false,
        },

        subscriptionExpiresAt: {
          type: "date",
          required: false,
          input: false,
        },
      },
    }),
  ],
});

// Authentication methods
export const { signIn, signUp, signOut, useSession } = authClient;
