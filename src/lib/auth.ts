import "server-only";

// DNS fix: MongoDB Atlas (mongodb+srv) er jonno, shobar upore thakte hobe
import dns from "node:dns";
dns.setServers(["8.8.8.8", "8.8.4.4"]);

import { betterAuth } from "better-auth";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { jwt } from "better-auth/plugins";
import { MongoClient } from "mongodb";
import { APIError, createAuthMiddleware } from "better-auth/api";

// MongoDB connection reuse (Next.js hot reload e bar bar connect na hoy)
const globalForMongo = globalThis as typeof globalThis & {
  mongoClient?: MongoClient;
};

const client =
  globalForMongo.mongoClient ?? new MongoClient(process.env.MONGODB_URI!);

if (process.env.NODE_ENV !== "production") {
  globalForMongo.mongoClient = client;
}

const db = client.db("pizzahub");

// Better Auth Configuration
export const auth = betterAuth({
  baseURL: process.env.BETTER_AUTH_URL,
  secret: process.env.BETTER_AUTH_SECRET,

  database: mongodbAdapter(db, {
    client,
  }),

  trustedOrigins: [process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"],

  emailAndPassword: {
    enabled: true,
    minPasswordLength: 6,
    maxPasswordLength: 128,
  },

  hooks: {
    before: createAuthMiddleware(async (ctx) => {
      if (ctx.path !== "/sign-up/email") {
        return;
      }

      const password = ctx.body?.password;

      if (
        typeof password === "string" &&
        (!/[A-Z]/.test(password) || !/[a-z]/.test(password))
      ) {
        throw new APIError("BAD_REQUEST", {
          message:
            "Password must contain at least one uppercase and one lowercase letter.",
        });
      }
    }),
  },

  // Google Login (Google দিয়ে খোলা account সবসময় customer হয়)
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
      prompt: "select_account",
      mapProfileToUser: () => ({ role: "customer" }),
    },
  },

  // User Information
  user: {
    modelName: "users",

    additionalFields: {
      role: {
        type: "string",
        required: false,
        defaultValue: "customer",
        input: true,
      },

      businessName: {
        type: "string",
        required: false,
      },

      isBlocked: {
        type: "boolean",
        required: false,
        defaultValue: false,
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
  },

  // Validate User Information
  databaseHooks: {
    user: {
      create: {
        before: async (user) => {
          const role = (user.role as string | undefined) || "customer";
          const businessName = (
            user.businessName as string | undefined
          )?.trim();

          if (!["customer", "vendor"].includes(role)) {
            throw new APIError("BAD_REQUEST", {
              message: "Invalid user role.",
            });
          }

          if (role === "vendor" && !businessName) {
            throw new APIError("BAD_REQUEST", {
              message: "Business name is required for vendors.",
            });
          }

          const data: Record<string, unknown> = {
            ...user,
            role,
          };

          if (role === "vendor") {
            data.businessName = businessName;
            data.subscriptionPlan = "free";
          } else {
            delete data.businessName;
            delete data.subscriptionPlan;
            delete data.subscriptionExpiresAt;
          }

          return { data };
        },
      },

      update: {
        before: async (user) => {
          // Users cannot change protected fields through profile updates
          if (
            user.role !== undefined ||
            user.isBlocked !== undefined ||
            user.subscriptionPlan !== undefined ||
            user.subscriptionExpiresAt !== undefined
          ) {
            return false;
          }

          // Business name cannot be empty
          if (user.businessName !== undefined) {
            const businessName = (user.businessName as string).trim();

            if (!businessName) {
              throw new APIError("BAD_REQUEST", {
                message: "Business name cannot be empty.",
              });
            }

            return {
              data: { ...user, businessName },
            };
          }

          return {
            data: user,
          };
        },

        // Business name বদলালে ওই vendor এর সব menu item এর নামও বদলে দেওয়া
        after: async (user) => {
          const updated = user as {
            id?: string;
            role?: string;
            businessName?: string;
          };

          if (updated.role === "vendor" && updated.id && updated.businessName) {
            await db
              .collection("menuItems")
              .updateMany(
                { vendorId: String(updated.id) },
                { $set: { vendorName: updated.businessName } },
              );
          }
        },
      },
    },
  },

  // JWT Plugin
  plugins: [jwt()],
});
