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
        },

        businessName: {
          type: "string",
        },

        subscriptionPlan: {
          type: "string",
        },
      },
    }),
  ],
});

// Authentication methods
export const { signIn, signUp, signOut, useSession } = authClient;
